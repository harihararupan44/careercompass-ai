/**
 * CareerCompass AI - Document & PDF Parsing Service
 * Extracts text and structured entities from uploaded documents (PDF, DOCX, TXT, JSON, MD)
 * and applies document classification.
 */

const zlib = require('zlib');
const { PDFParse } = require('pdf-parse');
const { classifyDocument } = require('./documentClassifier');
const { SKILL_CATEGORIES, normalizeSkill } = require('./matchingEngine');

/**
 * Extract clean plain text from DOCX (OpenXML zip) buffer safely
 * @param {Buffer} buffer
 * @returns {string}
 */
const extractTextFromDocx = (buffer) => {
  if (!buffer || !Buffer.isBuffer(buffer)) return '';

  try {
    let offset = 0;
    while (offset < buffer.length - 30) {
      // Check for ZIP local file header signature 0x04034b50 (PK\x03\x04)
      if (
        buffer[offset] === 0x50 &&
        buffer[offset + 1] === 0x4b &&
        buffer[offset + 2] === 0x03 &&
        buffer[offset + 3] === 0x04
      ) {
        const compressionMethod = buffer.readUInt16LE(offset + 8);
        const compressedSize = buffer.readUInt32LE(offset + 18);
        const fileNameLen = buffer.readUInt16LE(offset + 26);
        const extraLen = buffer.readUInt16LE(offset + 28);

        const fileNameStart = offset + 30;
        const fileNameEnd = fileNameStart + fileNameLen;
        const entryName = buffer.toString('utf8', fileNameStart, fileNameEnd);

        const dataStart = fileNameEnd + extraLen;

        if (entryName === 'word/document.xml') {
          let xmlStr = '';
          const dataSlice = compressedSize > 0
            ? buffer.slice(dataStart, dataStart + compressedSize)
            : buffer.slice(dataStart);

          if (compressionMethod === 8) {
            xmlStr = zlib.inflateRawSync(dataSlice).toString('utf8');
          } else if (compressionMethod === 0) {
            xmlStr = dataSlice.toString('utf8');
          }

          if (xmlStr) {
            return xmlStr
              .replace(/<w:p\b[^>]*>/gi, '\n')
              .replace(/<w:br\b[^>]*>/gi, '\n')
              .replace(/<w:tab\b[^>]*>/gi, '\t')
              .replace(/<[^>]+>/g, '')
              .replace(/&amp;/g, '&')
              .replace(/&lt;/g, '<')
              .replace(/&gt;/g, '>')
              .replace(/&quot;/g, '"')
              .replace(/&apos;/g, "'")
              .replace(/\r?\n\s*\r?\n/g, '\n')
              .trim();
          }
        }

        if (compressedSize > 0) {
          offset = dataStart + compressedSize;
          continue;
        }
      }
      offset++;
    }
  } catch (docxErr) {
    // Silently fall through to XML/string regex fallback
  }

  // Fallback 1: Extract <w:t> tags from raw buffer text
  const rawStr = buffer.toString('utf8');
  const tagMatches = rawStr.match(/<w:t[^>]*>(.*?)<\/w:t>/g);
  if (tagMatches && tagMatches.length > 0) {
    return tagMatches
      .map(t => t.replace(/<[^>]+>/g, ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // Fallback 2: Printable text
  return rawStr.replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim();
};

/**
 * Extract raw text from PDF buffer safely
 * @param {Buffer} buffer
 * @returns {Promise<string>}
 */
const extractTextFromPdf = async (buffer) => {
  if (!buffer || !Buffer.isBuffer(buffer)) return '';

  try {
    const parser = new PDFParse({ data: buffer });
    await parser.load();
    const result = await parser.getText();
    if (result && typeof result.text === 'string' && result.text.trim()) {
      return result.text.trim();
    }
  } catch (pdfErr) {
    // Fallback: extract ASCII and UTF-8 strings from stream
    const rawStr = buffer.toString('utf8');
    const streamMatches = rawStr.match(/\(([^()]{2,})\)|\[([^\[\]]{2,})\]/g);
    if (streamMatches && streamMatches.length > 5) {
      return streamMatches
        .map(m => m.replace(/^[(\[]|[)\]]$/g, '').trim())
        .filter(m => m.length > 2 && !/^[\x00-\x1F]+$/.test(m))
        .join(' ');
    }
  }

  // Clean fallback string representation
  return buffer.toString('utf8').replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim();
};

/**
 * Extract structured resume sections from plain text
 */
const extractStructuredSections = (text = '', fileName = '') => {
  const clean = (text || '').trim();
  const lines = clean.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  let summary = '';
  const skillsFound = new Set();
  const experienceList = [];
  const projectList = [];
  const educationList = [];

  // Flattened skill dictionary
  const allKnownSkills = [];
  for (const set of Object.values(SKILL_CATEGORIES)) {
    allKnownSkills.push(...Array.from(set));
  }

  // Detect skills across entire document
  const lowerText = clean.toLowerCase();
  for (const skill of allKnownSkills) {
    const regex = new RegExp(`(^|[^a-zA-Z0-9_])${skill.replace('+', '\\+').replace('.', '\\.')}([^a-zA-Z0-9_]|$)`, 'i');
    if (regex.test(lowerText)) {
      skillsFound.add(normalizeSkill(skill));
    }
  }

  // Section parsing
  let currentSection = 'summary'; // starts in header/summary
  let currentExp = null;
  let currentProj = null;

  const sectionHeaders = {
    summary: /^(summary|professional summary|executive summary|about me|objective)\b/i,
    skills: /^(skills|technical skills|technologies|core competencies|skills & tools)\b/i,
    experience: /^(work experience|professional experience|experience|employment history|work history)\b/i,
    projects: /^(projects|personal projects|technical projects|academic projects)\b/i,
    education: /^(education|academic background|university|degrees?)\b/i,
    certifications: /^(certifications?|licenses?|credentials?)\b/i
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Check for section transition
    let switched = false;
    for (const [secName, regex] of Object.entries(sectionHeaders)) {
      if (regex.test(line)) {
        currentSection = secName;
        switched = true;
        break;
      }
    }
    if (switched) continue;

    if (currentSection === 'summary') {
      if (!summary && line.length > 25 && !line.includes('@') && !line.includes('http')) {
        summary = line;
      } else if (summary && summary.length < 250) {
        summary += ' ' + line;
      }
    } else if (currentSection === 'experience') {
      // Check if line looks like a role/company
      if (line.length < 60 && /\b(at|in|–|-|\||,)\b/i.test(line) && !line.startsWith('•') && !line.startsWith('-')) {
        if (currentExp) experienceList.push(currentExp);
        const parts = line.split(/[–\-|\|,]/).map(p => p.trim());
        currentExp = {
          role: parts[0] || 'Software Engineer',
          company: parts[1] || 'Tech Company',
          startDate: '2023',
          endDate: 'Present',
          description: ''
        };
      } else if (currentExp) {
        currentExp.description += (currentExp.description ? ' ' : '') + line;
      } else {
        currentExp = {
          role: 'Software Developer',
          company: 'Engineering Organization',
          startDate: '',
          endDate: '',
          description: line
        };
      }
    } else if (currentSection === 'projects') {
      if (line.length < 50 && !line.startsWith('•') && !line.startsWith('-')) {
        if (currentProj) projectList.push(currentProj);
        currentProj = {
          title: line,
          description: '',
          technologies: []
        };
      } else if (currentProj) {
        currentProj.description += (currentProj.description ? ' ' : '') + line;
      }
    } else if (currentSection === 'education') {
      if (line.length < 80 && /\b(university|college|institute|bachelor|master|b\.s|b\.e|b\.tech)\b/i.test(line)) {
        educationList.push({
          institution: line,
          degree: 'Bachelor of Science / Technology',
          fieldOfStudy: 'Computer Science',
          startYear: 2020,
          endYear: 2024
        });
      }
    }
  }

  if (currentExp) experienceList.push(currentExp);
  if (currentProj) projectList.push(currentProj);

  return {
    title: fileName ? fileName.replace(/\.[^/.]+$/, '').trim() : 'Candidate Resume',
    summary: summary || (lines.length > 1 ? lines.slice(0, 2).join(' ') : 'Software professional profile'),
    skills: Array.from(skillsFound),
    experience: experienceList,
    projects: projectList,
    education: educationList,
    rawText: clean
  };
};

/**
 * Main parse & classify pipeline
 * @param {object} params
 * @param {string|Buffer} [params.fileBase64]
 * @param {Buffer} [params.buffer]
 * @param {string} [params.textContent]
 * @param {string} [params.fileName]
 * @param {string} [params.fileType]
 */
const parseAndClassifyDocument = async ({ fileBase64, buffer, textContent, fileName = '', fileType = '' }) => {
  let rawText = '';

  // 1. Resolve buffer if base64 provided
  let fileBuffer = buffer;
  if (!fileBuffer && fileBase64) {
    const base64Clean = fileBase64.replace(/^data:[^;]+;base64,/, '');
    fileBuffer = Buffer.from(base64Clean, 'base64');
  }

  // 2. Extract text according to type
  const lowerFileName = (fileName || '').toLowerCase();
  const lowerFileType = (fileType || '').toLowerCase();
  const isPdf = lowerFileType.includes('pdf') || lowerFileName.endsWith('.pdf');
  const isDocx = lowerFileType.includes('docx') || lowerFileType.includes('wordprocessingml') || lowerFileName.endsWith('.docx');

  if (isPdf && fileBuffer) {
    rawText = await extractTextFromPdf(fileBuffer);
  } else if (isDocx && fileBuffer) {
    rawText = extractTextFromDocx(fileBuffer);
  } else if (textContent && typeof textContent === 'string' && textContent.trim()) {
    rawText = textContent.trim();
  } else if (fileBuffer) {
    rawText = fileBuffer.toString('utf8');
  }

  // 3. Classify document
  const classification = classifyDocument(rawText, fileName);

  // 4. If NOT a resume (e.g. lesson plan, syllabus, transcript, job description, etc.)
  if (!classification.isResume) {
    return {
      success: true,
      isResume: false,
      documentType: classification.documentType,
      confidence: classification.confidence,
      warningMessage: classification.warningMessage,
      explanation: classification.explanation,
      rawText: rawText.slice(0, 1000),
      parsedData: {
        title: fileName ? fileName.replace(/\.[^/.]+$/, '').trim() : 'Uploaded Document',
        fileName,
        documentType: classification.documentType,
        summary: `Document classified as ${classification.documentType.replace('_', ' ')}. Not analyzed as a candidate resume.`,
        skills: [],
        experience: [],
        projects: [],
        education: []
      }
    };
  }

  // 5. Valid Resume: extract structured data
  const structured = extractStructuredSections(rawText, fileName);

  return {
    success: true,
    isResume: true,
    documentType: 'resume',
    confidence: classification.confidence,
    warningMessage: null,
    explanation: classification.explanation,
    rawText: rawText.slice(0, 2000),
    parsedData: {
      title: structured.title,
      fileName,
      documentType: 'resume',
      summary: structured.summary,
      skills: structured.skills,
      experience: structured.experience,
      projects: structured.projects,
      education: structured.education
    }
  };
};

module.exports = {
  extractTextFromPdf,
  extractTextFromDocx,
  extractStructuredSections,
  parseAndClassifyDocument
};
