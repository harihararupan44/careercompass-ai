/**
 * CareerCompass AI - Document Classification Service
 * Distinguishes between:
 * 1. resume (Curriculum Vitae / Professional Resume)
 * 2. lesson_plan (Academic lesson plan, syllabus, curriculum, lecture outline)
 * 3. transcript (Official academic transcript, grade card, degree certificate)
 * 4. job_description (Job listing, vacancy, hiring requirements)
 * 5. other (General notes, essays, non-career text, insufficient content)
 */

// Explicit regex and keyword sets for each document type
const LESSON_PLAN_INDICATORS = [
  /\blesson\s+plan\b/i,
  /\bsyllabus\b/i,
  /\bcurriculum\b/i,
  /\bunit\s+plan\b/i,
  /\blearning\s+objectives?\b/i,
  /\blearning\s+outcomes?\b/i,
  /\binstructional\s+(materials?|strategies?|goals?)\b/i,
  /\bpedagog(y|ical)\b/i,
  /\bgrade\s+level\b/i,
  /\bclass\s+schedule\b/i,
  /\blecture\s+(schedule|outline|notes?)\b/i,
  /\bteaching\s+strategies?\b/i,
  /\bhomework\s+(assignment|due)\b/i,
  /\bformative\s+assessment\b/i,
  /\bsummative\s+assessment\b/i,
  /\bswbat\b/i, // Students Will Be Able To
  /\bstudents?\s+will\s+be\s+able\s+to\b/i,
  /\bclassroom\s+management\b/i,
  /\btextbook\s*[:\-]/i,
  /\bcourse\s+(outline|code|prerequisites?|description)\b/i,
  /\bsemester\s+plan\b/i,
  /\bweek\s+\d+\s*[:\-]/i,
  /\bmodule\s+\d+\s*[:\-]\s*(lecture|topic|session)/i,
  /\bassessment\s+rubric\b/i
];

const TRANSCRIPT_INDICATORS = [
  /\bofficial\s+transcript\b/i,
  /\bacademic\s+transcript\b/i,
  /\bgrade\s+point\s+average\b/i,
  /\bcumulative\s+gpa\b/i,
  /\bstatement\s+of\s+marks\b/i,
  /\bmark\s*sheet\b/i,
  /\bsemester\s+grade\b/i,
  /\bcredits?\s+(earned|registered|completed)\b/i,
  /\bgrading\s+system\b/i,
  /\bregistrar\s+(signature|office)\b/i,
  /\bdegree\s+(conferred|awarded)\b/i,
  /\bdean'?s\s+list\b/i,
  /\benrollment\s+no\b/i,
  /\broll\s+number\b/i
];

const JOB_DESCRIPTION_INDICATORS = [
  /\bjob\s+description\b/i,
  /\babout\s+the\s+role\b/i,
  /\bwhat\s+you('ll|\s+will)\s+do\b/i,
  /\bwho\s+you\s+are\b/i,
  /\bwe\s+are\s+(hiring|seeking|looking\s+for)\b/i,
  /\bresponsibilities\s*[:\-]/i,
  /\bminimum\s+qualifications\s*[:\-]/i,
  /\bpreferred\s+qualifications\s*[:\-]/i,
  /\brequirements\s*[:\-]/i,
  /\bequal\s+opportunity\s+employer\b/i,
  /\bsalary\s+range\s*[:\-]/i,
  /\bcompensation\s*[:\-]/i,
  /\bapply\s+(now|today|online)\b/i,
  /\breporting\s+to\s*[:\-]/i
];

const RESUME_POSITIVE_INDICATORS = [
  /\b(curriculum\s+vitae|resume|\bcv\b)\b/i,
  /\b(work|professional)?\s*experience[ds]?\b/i,
  /\bemployment\s+history\b/i,
  /\b(technical\s+skills|skills\s+summary|core\s+competencies|skills?)\b/i,
  /\beducation\b/i,
  /\bprojects?\s*[:\-]/i,
  /\bcertifications?\b/i,
  /\bachievements?\b/i,
  /\bprofessional\s+summary\b/i,
  /\b(software\s+engineer|developer|programmer|architect|consultant|analyst|intern(ship)?)\b/i,
  /\bgithub\.com\/[a-zA-Z0-9_\-]+/i,
  /\blinkedin\.com\/in\/[a-zA-Z0-9_\-]+/i,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/ // Email
];

/**
 * Classify a document based on its raw text and filename
 * @param {string} text - Raw extracted text content
 * @param {string} [fileName=''] - File name with extension
 * @returns {object} Classification result with documentType, isResume, confidence, warningMessage
 */
const classifyDocument = (text = '', fileName = '') => {
  const cleanText = (text || '').trim();
  const cleanFileName = (fileName || '').toLowerCase();

  // 1. Guard against empty / insufficient text
  if (!cleanText || cleanText.length < 30) {
    return {
      documentType: 'other',
      isResume: false,
      confidence: 0.9,
      indicatorsFound: ['insufficient_text_content'],
      explanation: 'The uploaded file has insufficient text content or could not be parsed.',
      warningMessage: 'This document does not contain readable text. Upload a resume/CV for accurate resume analysis.'
    };
  }

  // 2. Check filename clues
  let fileNameLessonPlan = /lesson[-_ ]*plan|syllabus|curriculum|unit[-_ ]*plan|course[-_ ]*outline/i.test(cleanFileName);
  let fileNameTranscript = /transcript|marksheet|mark[-_ ]*sheet|grade[-_ ]*card/i.test(cleanFileName);
  let fileNameJd = /job[-_ ]*desc|job[-_ ]*description|\bjd\b/i.test(cleanFileName);
  let fileNameResume = /resume|curriculum[-_ ]*vitae|\bcv\b/i.test(cleanFileName);

  // 3. Count indicator matches in body text
  const matchedLessonPlan = LESSON_PLAN_INDICATORS.filter(pattern => pattern.test(cleanText));
  const matchedTranscript = TRANSCRIPT_INDICATORS.filter(pattern => pattern.test(cleanText));
  const matchedJd = JOB_DESCRIPTION_INDICATORS.filter(pattern => pattern.test(cleanText));
  const matchedResume = RESUME_POSITIVE_INDICATORS.filter(pattern => pattern.test(cleanText));

  // Weight scores
  let lessonPlanScore = matchedLessonPlan.length * 1.5 + (fileNameLessonPlan ? 3.0 : 0);
  let transcriptScore = matchedTranscript.length * 1.5 + (fileNameTranscript ? 3.0 : 0);
  let jdScore = matchedJd.length * 1.2 + (fileNameJd ? 2.5 : 0);
  let resumeScore = matchedResume.length * 1.0 + (fileNameResume ? 3.0 : 0);

  // Specific contextual vetoes:
  // If "lesson plan" or "syllabus" or "learning objectives" is explicitly present with no work experience / projects:
  if (/\blesson\s+plan\b/i.test(cleanText) || (/\bsyllabus\b/i.test(cleanText) && !/\bemployment\s+history\b/i.test(cleanText))) {
    lessonPlanScore += 4;
  }

  // Check highest category
  if (lessonPlanScore >= 2.5 && lessonPlanScore > resumeScore) {
    return {
      documentType: 'lesson_plan',
      isResume: false,
      confidence: Math.min(0.98, 0.6 + lessonPlanScore * 0.08),
      indicatorsFound: matchedLessonPlan.map(p => p.toString()),
      explanation: 'The document contains academic lesson planning, syllabus, and instructional unit markers.',
      warningMessage: 'This document appears to be a lesson plan rather than a resume. Upload a resume/CV for accurate resume analysis.'
    };
  }

  if (transcriptScore >= 2.5 && transcriptScore > resumeScore) {
    return {
      documentType: 'transcript',
      isResume: false,
      confidence: Math.min(0.98, 0.6 + transcriptScore * 0.08),
      indicatorsFound: matchedTranscript.map(p => p.toString()),
      explanation: 'The document contains academic grades, semester transcripts, or degree certificate markers.',
      warningMessage: 'This document appears to be an academic transcript rather than a resume. Upload a resume/CV for accurate resume analysis.'
    };
  }

  if (jdScore >= 3.0 && jdScore > resumeScore && !/\bmy\s+experience\b/i.test(cleanText)) {
    return {
      documentType: 'job_description',
      isResume: false,
      confidence: Math.min(0.95, 0.6 + jdScore * 0.07),
      indicatorsFound: matchedJd.map(p => p.toString()),
      explanation: 'The document contains job posting and employer requirement markers.',
      warningMessage: 'This document appears to be a job description rather than a resume. Upload a resume/CV for accurate resume analysis.'
    };
  }

  // 4. Verify candidate resume structure
  // A valid resume must have at least 2 structural signals or strong resumeScore
  const hasExperience = /\b(experience[ds]?|employment|work\s+history|intern(ship)?)\b/i.test(cleanText);
  const hasSkills = /\b(skills?|technolog(y|ies)|competenc(y|ies)|stack)\b/i.test(cleanText);
  const hasEducation = /\b(education|university|college|degree|bachelor|master|b\.tech|b\.e|b\.s|phd|associate)\b/i.test(cleanText);
  const hasProjects = /\bprojects?\b/i.test(cleanText);
  const hasContact = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/.test(cleanText) || /\b(phone|email|linkedin|github)\b/i.test(cleanText);
  const hasResumeKeyword = /\b(resume|curriculum\s+vitae|\bcv\b)\b/i.test(cleanText) || fileNameResume;

  const resumeStructuralSignals = [hasExperience, hasSkills, hasEducation, hasProjects, hasContact, hasResumeKeyword].filter(Boolean).length;

  if (resumeStructuralSignals >= 2 || resumeScore >= 2.0) {
    return {
      documentType: 'resume',
      isResume: true,
      confidence: Math.min(0.99, 0.5 + resumeStructuralSignals * 0.1 + resumeScore * 0.05),
      indicatorsFound: matchedResume.map(p => p.toString()),
      explanation: 'Valid professional resume structure detected with candidate history and technical qualifications.',
      warningMessage: null
    };
  }

  // 5. Fallback: non-resume / general document
  return {
    documentType: 'other',
    isResume: false,
    confidence: 0.75,
    indicatorsFound: [],
    explanation: 'The document lacks standard resume sections such as work experience, technical skills, and candidate contact info.',
    warningMessage: 'This document does not appear to be a resume. Upload a resume/CV for accurate resume analysis.'
  };
};

module.exports = {
  classifyDocument,
  LESSON_PLAN_INDICATORS,
  TRANSCRIPT_INDICATORS,
  JOB_DESCRIPTION_INDICATORS,
  RESUME_POSITIVE_INDICATORS
};
