/**
 * CareerCompass AI - Centralized Deterministic Skill Matching Engine
 * Version: 3.0.0-evidence-weighted
 *
 * Implements transparent, evidence-based weighted scoring:
 * - Required technical skills: 45% (Direct match: 100%, Related foundation: 25-50%, Missing: 0%)
 * - Responsibilities & relevant project evidence: 20% (Academic, personal, GitHub, internship projects for entry-level)
 * - Core programming & CS foundations: 15% (DSA, OOP, DBMS, OS, Networking, Git)
 * - Education & experience-level suitability: 10% (CS degree + 0-2 YOE alignment)
 * - Preferred qualifications & supporting evidence: 10% (Nice-to-have tools or supporting competencies)
 */

const { validateJobDescription, USER_FACING_ERROR_MESSAGE } = require('../utils/jdValidator');

// Comprehensive skill alias normalization map
const SKILL_ALIASES = {
  // Languages & Core Web
  'js': 'javascript',
  'es6': 'javascript',
  'ecmascript': 'javascript',
  'ts': 'typescript',
  'py': 'python',
  'golang': 'go',
  'c++': 'c++',
  'cpp': 'c++',
  'c#': 'c#',
  'csharp': 'c#',
  'rb': 'ruby',
  'asm': 'assembly',
  'html': 'html',
  'html5': 'html',
  'html/css': 'html',
  'css': 'css',
  'css3': 'css',

  // Embedded, Systems, Firmware & Hardware
  'arm cortex': 'arm cortex-m',
  'arm cortex-m': 'arm cortex-m',
  'cortex-m': 'arm cortex-m',
  'stm32': 'stm32',
  'freertos': 'freertos',
  'rtos': 'rtos',
  'uart': 'uart',
  'spi': 'spi',
  'i2c': 'i2c',
  'i2c bus': 'i2c',
  'can': 'can',
  'can bus': 'can',
  'canbus': 'can',
  'jtag': 'jtag/swd',
  'swd': 'jtag/swd',
  'jtag/swd': 'jtag/swd',
  'bare metal': 'bare-metal firmware',
  'bare-metal': 'bare-metal firmware',
  'bare-metal firmware': 'bare-metal firmware',
  'bare metal firmware': 'bare-metal firmware',
  'bare-metal firmware': 'bare-metal firmware',
  'device driver': 'device drivers',
  'device drivers': 'device drivers',
  'firmware': 'firmware',
  'embedded c': 'embedded c',
  'embedded systems': 'embedded systems',
  'microcontroller': 'microcontrollers',
  'microcontrollers': 'microcontrollers',
  'mcu': 'microcontrollers',
  'embedded linux': 'embedded linux',
  'pcb': 'pcb design',
  'pcb design': 'pcb design',
  'logic analyzer': 'logic analyzer',
  'oscilloscope': 'oscilloscope',
  'ble': 'ble',
  'bluetooth low energy': 'ble',

  // Frontend
  'react.js': 'react',
  'reactjs': 'react',
  'next.js': 'next.js',
  'nextjs': 'next.js',
  'vue.js': 'vue',
  'vuejs': 'vue',
  'angular.js': 'angular',
  'angularjs': 'angular',
  'tailwind': 'tailwind css',
  'tailwindcss': 'tailwind css',

  // Backend
  'node': 'node.js',
  'nodejs': 'node.js',
  'node.js': 'node.js',
  'express': 'express.js',
  'expressjs': 'express.js',
  'express.js': 'express.js',
  'spring': 'spring boot',
  'springboot': 'spring boot',
  'dotnet': '.net',
  'asp.net': '.net',
  'fastapi': 'fastapi',
  'django': 'django',
  'flask': 'flask',

  // Databases
  'postgres': 'postgresql',
  'pgsql': 'postgresql',
  'mongo': 'mongodb',
  'mongodb': 'mongodb',
  'mysql': 'mysql',
  'es': 'elasticsearch',
  'elastic': 'elasticsearch',
  'dbms': 'dbms',
  'database management systems': 'dbms',
  'database management system': 'dbms',

  // Cloud & DevOps
  'amazon web services': 'aws',
  'google cloud': 'gcp',
  'google cloud platform': 'gcp',
  'azure cloud': 'azure',
  'microsoft azure': 'azure',
  'k8s': 'kubernetes',
  'ci/cd': 'ci/cd',
  'cicd': 'ci/cd',
  'continuous integration': 'ci/cd',
  'github actions': 'github actions',
  'git': 'git',
  'github': 'git',
  'git/github': 'git',
  'version control': 'git',

  // Architecture & Core CS
  'dsa': 'dsa',
  'data structures & algorithms': 'dsa',
  'data structures and algorithms': 'dsa',
  'data structures algorithms': 'dsa',
  'data structures': 'dsa',
  'algorithms': 'dsa',
  'oop': 'oop',
  'object oriented programming': 'oop',
  'object-oriented programming': 'oop',
  'os': 'operating systems',
  'operating systems': 'operating systems',
  'operating system': 'operating systems',
  'computer networks': 'computer networks',
  'networking': 'computer networks',
  'cn': 'computer networks',
  'system design': 'system design',
  'hld': 'system design',
  'lld': 'system design',
  'microservice': 'microservices',
  'microservices architecture': 'microservices',
  'rest': 'rest apis',
  'restful': 'rest apis',
  'rest api': 'rest apis',
  'rest apis': 'rest apis',

  // AI & Data
  'ml': 'machine learning',
  'ai': 'artificial intelligence',
  'dl': 'deep learning',
  'nlp': 'nlp',
  'llm': 'llm',
  'llms': 'llm',
  'tf': 'tensorflow',
  'sklearn': 'scikit-learn',
  'scikit learn': 'scikit-learn',

  // Mobile
  'rn': 'react native',
  'react-native': 'react native',

  // Testing & Quality Assurance
  'postman': 'postman',
  'jest': 'jest',
  'cypress': 'cypress',
  'selenium': 'selenium',
  'mocha': 'mocha',
  'chai': 'chai',
  'junit': 'junit',
  'pytest': 'pytest',

  // Tools & Modern Development
  'figma': 'figma',
  'jira': 'jira',
  'confluence': 'confluence',
  'webpack': 'webpack',
  'vite': 'vite',
  'prisma': 'prisma',
  'supabase': 'supabase',
  'bootstrap': 'bootstrap',
  'graphql': 'graphql',
  'apollo': 'apollo',
  'material ui': 'material ui',
  'mui': 'material ui',
  'sass': 'sass',
  'scss': 'sass',

  // Abbreviations & Common Variants
  'c/c++': 'c++',
  'python 3': 'python',
  'python3': 'python',
  'core java': 'java',
  'html/css': 'html',
  'html5': 'html',
  'css3': 'css',
  'restful apis': 'rest apis',
  'rest api': 'rest apis',
  'restful api': 'rest apis',
  'mern': 'react',
  'mean': 'angular'
};

// Skill Taxonomy & Categories
const SKILL_CATEGORIES = {
  embeddedSystems: new Set([
    'arm cortex-m', 'stm32', 'freertos', 'rtos', 'embedded c', 'bare-metal firmware',
    'device drivers', 'firmware', 'uart', 'spi', 'i2c', 'can', 'jtag/swd',
    'microcontrollers', 'embedded linux', 'dsp', 'fpga', 'logic analyzer',
    'oscilloscope', 'pcb design', 'ble', 'embedded systems', 'assembly'
  ]),
  languages: new Set([
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'c', 'go', 'rust',
    'ruby', 'php', 'swift', 'kotlin', 'sql', 'bash', 'shell', 'r', 'matlab', 'scala', 'dart',
    'html', 'css'
  ]),
  frameworks: new Set([
    'react', 'next.js', 'vue', 'angular', 'svelte', 'node.js', 'express.js',
    'nest.js', 'django', 'flask', 'fastapi', 'spring boot', '.net', 'laravel',
    'tailwind css', 'redux', 'react native', 'flutter'
  ]),
  toolsAndTesting: new Set([
    'postman', 'jest', 'cypress', 'selenium', 'mocha', 'chai', 'junit', 'pytest',
    'figma', 'jira', 'confluence', 'webpack', 'vite', 'prisma',
    'graphql', 'apollo', 'supabase', 'bootstrap', 'material ui', 'sass'
  ]),
  databases: new Set([
    'postgresql', 'mysql', 'mongodb', 'redis', 'elasticsearch', 'cassandra',
    'dynamodb', 'sqlite', 'oracle', 'firebase', 'sql', 'dbms'
  ]),
  csFoundations: new Set([
    'dsa', 'oop', 'dbms', 'operating systems', 'computer networks', 'system design', 'c', 'c++', 'software engineering'
  ]),
  cloudDevops: new Set([
    'aws', 'gcp', 'azure', 'docker', 'kubernetes', 'terraform', 'ci/cd',
    'git', 'linux', 'jenkins', 'ansible', 'prometheus', 'grafana', 'github actions'
  ]),
  architecture: new Set([
    'system design', 'dsa', 'microservices',
    'rest apis', 'graphql', 'grpc', 'kafka', 'rabbitmq', 'distributed systems'
  ]),
  aimlData: new Set([
    'machine learning', 'deep learning', 'pytorch', 'tensorflow', 'scikit-learn',
    'pandas', 'numpy', 'nlp', 'computer vision', 'llm', 'transformers', 'spark'
  ]),
  softSkills: new Set([
    'communication', 'leadership', 'problem solving', 'teamwork', 'mentorship',
    'agile', 'scrum', 'collaboration', 'critical thinking', 'time management'
  ])
};

/**
 * Clean and canonicalize a skill string
 */
const normalizeSkill = (skill) => {
  if (!skill || typeof skill !== 'string') return '';
  const pre = skill
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ');
  const cleaned = pre
    .replace(/[^\w\s\+\#\.\/\-]/g, '')
    .replace(/\s+/g, ' ');
  return SKILL_ALIASES[cleaned] || SKILL_ALIASES[pre] || cleaned;
};

/**
 * Categorize a skill into a recognized domain
 */
const categorizeSkill = (normalized) => {
  for (const [cat, set] of Object.entries(SKILL_CATEGORIES)) {
    if (set.has(normalized)) return cat;
  }
  return 'generalTechnical';
};

/**
 * Infer the Target Role title from the Job Description text
 */
const inferTargetRoleFromJd = (jdText = '', providedTitle = '') => {
  const cleanJd = (jdText || '').trim();
  const lowerJd = cleanJd.toLowerCase();

  // 1. Explicit title declarations
  const titleHeaderRegex = /(?:job\s+title|title|role|position)\s*[:\-]\s*([^\r\n,]+)/i;
  const headerMatch = cleanJd.match(titleHeaderRegex);
  if (headerMatch && headerMatch[1]) {
    const candidate = headerMatch[1].trim().replace(/^["']|["']$/g, '');
    if (candidate.length >= 3 && candidate.length <= 60) {
      return candidate;
    }
  }

  // 2. "Seeking a(n) [Role]" or "Hiring a(n) [Role]"
  const seekingRegex = /(?:seeking|looking\s+for|hiring)\s+(?:an?|our)\s+([a-zA-Z0-9\s\/\+\#\-]+?(?:engineer|developer|architect|specialist|lead|manager|consultant|scientist|analyst|designer|programmer))/i;
  const seekingMatch = cleanJd.match(seekingRegex);
  if (seekingMatch && seekingMatch[1]) {
    const candidate = seekingMatch[1].trim().replace(/^["']|["']$/g, '');
    if (candidate.length >= 4 && candidate.length <= 60) {
      return candidate.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }
  }

  // 3. Domain keyword heuristics
  const embeddedHits = ['arm cortex', 'stm32', 'freertos', 'bare-metal', 'device drivers', 'uart', 'spi', 'i2c', 'firmware', 'embedded c'].filter(k => lowerJd.includes(k)).length;
  if (embeddedHits >= 2) {
    if (lowerJd.includes('senior') || lowerJd.includes('lead')) return 'Senior Embedded Systems Engineer';
    return 'Embedded Systems Engineer';
  }

  const mlHits = ['machine learning', 'deep learning', 'pytorch', 'tensorflow', 'nlp', 'computer vision', 'data scientist'].filter(k => lowerJd.includes(k)).length;
  if (mlHits >= 2) return 'Machine Learning Engineer';

  const devopsHits = ['devops', 'kubernetes', 'terraform', 'ci/cd', 'infrastructure', 'site reliability'].filter(k => lowerJd.includes(k)).length;
  if (devopsHits >= 2 && !lowerJd.includes('react') && !lowerJd.includes('frontend')) {
    return 'DevOps / Cloud Platform Engineer';
  }

  const iosHits = ['ios', 'swift', 'swiftui', 'xcode'].filter(k => lowerJd.includes(k)).length;
  if (iosHits >= 2) return 'iOS Engineer';

  const androidHits = ['android', 'kotlin', 'jetpack compose'].filter(k => lowerJd.includes(k)).length;
  if (androidHits >= 2) return 'Android Developer';

  // 4. Respect provided title if not generic
  const isGeneric = !providedTitle || /^(full\s+stack\s+engineer|software\s+engineer|software\s+developer|candidate)$/i.test(providedTitle.trim());
  if (providedTitle && !isGeneric) {
    return providedTitle.trim();
  }

  // 5. First line heuristic
  const firstLine = cleanJd.split(/\r?\n/)[0].trim().replace(/^#+\s*/, '');
  if (firstLine.length >= 4 && firstLine.length <= 50 && /(?:engineer|developer|architect|lead|specialist|scientist|analyst)/i.test(firstLine)) {
    return firstLine;
  }

  return providedTitle && providedTitle.trim() ? providedTitle.trim() : 'Software Engineer';
};

/**
 * Extract requirements from a Job Description text and separate Required vs Preferred vs Soft Skills
 */
const extractRequirementsFromJd = (job = {}, candidateSkills = []) => {
  const jobObj = typeof job === 'string' ? { description: job } : (job || {});
  const jdText = [
    jobObj.title ? `Job Title: ${jobObj.title}` : '',
    jobObj.description || '',
    jobObj.requirements || '',
    jobObj.responsibilities || '',
    jobObj.notes || ''
  ].join('\n');

  const requiredPool = [];
  const preferredPool = [];
  const softPool = [];

  // 1. Explicit skills array on job
  if (Array.isArray(jobObj.skills) && jobObj.skills.length > 0) {
    jobObj.skills.forEach((s, idx) => {
      const norm = normalizeSkill(s);
      if (norm) {
        if (SKILL_CATEGORIES.softSkills.has(norm)) {
          softPool.push(norm);
        } else if (idx < 5) {
          requiredPool.push(norm);
        } else {
          preferredPool.push(norm);
        }
      }
    });
  }

  // Flatten recognized skills dictionary: categories + aliases + candidate skills
  const allKnownSkills = [];
  for (const set of Object.values(SKILL_CATEGORIES)) {
    allKnownSkills.push(...Array.from(set));
  }
  for (const alias of Object.keys(SKILL_ALIASES)) {
    allKnownSkills.push(alias);
  }
  if (Array.isArray(candidateSkills)) {
    candidateSkills.forEach(s => {
      const sStr = typeof s === 'object' ? s.name : s;
      if (typeof sStr === 'string' && sStr.trim().length >= 2 && sStr.trim().length <= 40) {
        const clean = sStr.toLowerCase().trim();
        if (!/^[0-9]+$/.test(clean)) {
          allKnownSkills.push(clean);
        }
      }
    });
  }

  const uniqueKnownSkills = Array.from(new Set(allKnownSkills))
    .filter(s => s && (s.length >= 2 || s === 'c' || s === 'r'))
    .sort((a, b) => b.length - a.length);

  // Helper to extract skills from a chunk of text
  const matchSkillsInChunk = (textChunk, section) => {
    const lower = textChunk.toLowerCase();
    for (const rawSkill of uniqueKnownSkills) {
      const escaped = rawSkill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
      if (regex.test(lower)) {
        const canonical = normalizeSkill(rawSkill) || rawSkill;
        if (SKILL_CATEGORIES.softSkills.has(canonical)) {
          if (!softPool.includes(canonical)) softPool.push(canonical);
        } else if (section === 'preferred') {
          if (!preferredPool.includes(canonical)) preferredPool.push(canonical);
        } else {
          if (!requiredPool.includes(canonical)) requiredPool.push(canonical);
        }
      }
    }
  };

  // Parse lines without discarding content on header lines
  const lines = jdText.split(/\r?\n/);
  let currentSection = 'required';
  const preferredRegex = /\b(preferred|nice\s+to\s+have|bonus|plus|desired|optional|good\s+to\s+have)\b/i;
  const requiredRegex = /\b(requirements?|qualifications?|must\s+have|minimum\s+qualifications?|what\s+you\s+need|who\s+you\s+are|key\s+skills?|responsibilities?)\b/i;

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    const hasPreferred = preferredRegex.test(trimmed);
    const hasRequired = requiredRegex.test(trimmed);

    if (hasPreferred && hasRequired) {
      const prefIdx = trimmed.search(preferredRegex);
      const reqPart = trimmed.substring(0, prefIdx);
      const prefPart = trimmed.substring(prefIdx);
      matchSkillsInChunk(reqPart, 'required');
      matchSkillsInChunk(prefPart, 'preferred');
      currentSection = 'preferred';
    } else if (hasPreferred) {
      currentSection = 'preferred';
      matchSkillsInChunk(trimmed, 'preferred');
    } else if (hasRequired) {
      currentSection = 'required';
      matchSkillsInChunk(trimmed, 'required');
    } else {
      matchSkillsInChunk(trimmed, currentSection);
    }
  }

  // Deduplicate between required and preferred (required takes precedence)
  let finalRequired = Array.from(new Set(requiredPool));
  let finalPreferred = Array.from(new Set(preferredPool.filter(p => !finalRequired.includes(p))));
  const finalSoft = Array.from(new Set(softPool));

  // SECTION PROMOTION:
  // If no required skills were matched, but preferred skills were, promote preferred skills
  // so the job requirements are not treated as empty.
  if (finalRequired.length === 0 && finalPreferred.length > 0) {
    finalRequired = [...finalPreferred];
    finalPreferred = [];
  }

  const targetRole = inferTargetRoleFromJd(jdText, job.title);

  // Experience level and degree detection
  const lowerJd = jdText.toLowerCase();
  const isJuniorRole = /(?:0\s*-\s*2|0\s*to\s*2|entry\s*level|junior|fresher|graduate|intern|associate|1\s*-\s*2\s*years?)/i.test(lowerJd) ||
                       /junior|entry|intern|associate/i.test(targetRole);
  const isSeniorRole = /(?:senior|lead|principal|staff|5\+?\s*years?|7\+?\s*years?)/i.test(lowerJd) ||
                       /senior|lead|principal|staff/i.test(targetRole);

  const requiresDegree = /(?:bachelor|b\.?s\.?|b\.?tech|b\.?e\.?|degree in|computer science|engineering)/i.test(lowerJd);

  return {
    targetRole,
    requiredSkills: finalRequired,
    preferredSkills: finalPreferred,
    softSkills: finalSoft,
    allJdSkills: Array.from(new Set([...finalRequired, ...finalPreferred, ...finalSoft])),
    hasExplicitRequirements: finalRequired.length > 0,
    isJuniorRole,
    isSeniorRole,
    requiresDegree
  };
};

/**
 * Evaluate evidence supporting candidate skills from Work Experience, Projects, and Certifications
 */
const extractCandidateSkillEvidence = (resume = {}) => {
  const evidenceMap = new Map();
  const candidateSoftSkills = new Set();

  const registerSkill = (rawSkill, source, weight, snippet = '') => {
    const norm = normalizeSkill(rawSkill);
    if (!norm) return;

    if (SKILL_CATEGORIES.softSkills.has(norm)) {
      candidateSoftSkills.add(norm);
      return;
    }

    if (!evidenceMap.has(norm)) {
      evidenceMap.set(norm, {
        skill: norm,
        category: categorizeSkill(norm),
        score: weight,
        sources: [source],
        snippets: snippet ? [snippet] : []
      });
    } else {
      const existing = evidenceMap.get(norm);
      existing.score = Math.min(1.0, existing.score + weight * 0.35);
      if (!existing.sources.includes(source)) {
        existing.sources.push(source);
      }
      if (snippet && !existing.snippets.includes(snippet)) {
        existing.snippets.push(snippet);
      }
    }
  };

  // 1. Direct Skills list (claimed: 0.85)
  if (Array.isArray(resume.skills)) {
    resume.skills.forEach(s => registerSkill(typeof s === 'object' ? s.name : s, 'skills_list', 0.85));
  }

  const allKnownSkills = [];
  for (const set of Object.values(SKILL_CATEGORIES)) {
    allKnownSkills.push(...Array.from(set));
  }
  for (const alias of Object.keys(SKILL_ALIASES)) {
    allKnownSkills.push(alias);
  }
  const uniqueKnownSkills = Array.from(new Set(allKnownSkills))
    .filter(s => s && (s.length >= 2 || s === 'c' || s === 'r'))
    .sort((a, b) => b.length - a.length);

  // 2. Work Experience (professional implementation: 1.0)
  if (Array.isArray(resume.experience)) {
    resume.experience.forEach(exp => {
      const desc = `${exp.role || ''} ${exp.company || ''} ${exp.description || ''}`;
      const text = desc.toLowerCase();
      for (const skill of uniqueKnownSkills) {
        const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
        if (regex.test(text)) {
          registerSkill(skill, `experience:${exp.role || 'Role'}`, 1.0, exp.description?.slice(0, 140));
        }
      }
    });
  }

  // 3. Projects (hands-on implementation: 1.0)
  if (Array.isArray(resume.projects)) {
    resume.projects.forEach(proj => {
      const projTitle = proj.title || 'Project';
      const projDesc = proj.description || '';
      if (Array.isArray(proj.technologies)) {
        proj.technologies.forEach(t => registerSkill(t, `project:${projTitle}`, 1.0, projDesc.slice(0, 140)));
      }
      const text = `${projTitle} ${projDesc}`.toLowerCase();
      for (const skill of uniqueKnownSkills) {
        const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
        if (regex.test(text)) {
          registerSkill(skill, `project:${projTitle}`, 1.0, projDesc.slice(0, 140));
        }
      }
    });
  }

  // 4. Certifications (credentialed: 0.90)
  if (Array.isArray(resume.certifications)) {
    resume.certifications.forEach(cert => {
      const certName = cert.name || 'Certification';
      const text = `${certName} ${cert.issuer || ''}`.toLowerCase();
      for (const skill of uniqueKnownSkills) {
        const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
        if (regex.test(text)) {
          registerSkill(skill, `certification:${certName}`, 0.90, `${certName} (${cert.issuer || ''})`);
        }
      }
    });
  }

  // 5. Soft skills from summary
  if (resume.summary) {
    const lowerSummary = resume.summary.toLowerCase();
    for (const soft of SKILL_CATEGORIES.softSkills) {
      if (lowerSummary.includes(soft)) {
        candidateSoftSkills.add(soft);
      }
    }
  }

  // 6. Direct extraction from rawText or raw string input
  const rawTextContent = typeof resume === 'string' ? resume : (resume.rawText || '');
  if (rawTextContent) {
    const lowerRaw = rawTextContent.toLowerCase();
    for (const skill of uniqueKnownSkills) {
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
      if (regex.test(lowerRaw)) {
        registerSkill(skill, 'resume_text', 0.85);
      }
    }
  }

  return { evidenceMap, candidateSoftSkills };
};

/**
 * Determine related foundational credit for a required skill
 */
const evaluateRelatedFoundation = (targetSkill, evidenceMap, resume = {}) => {
  const norm = normalizeSkill(targetSkill);

  const educations = Array.isArray(resume.education) ? resume.education : [];
  const hasCsDegree = educations.some(ed => {
    const text = `${ed.degree || ''} ${ed.fieldOfStudy || ''} ${ed.institution || ''}`.toLowerCase();
    return /computer\s+science|software\s+engineering|information\s+technology|computer\s+engineering|electrical|electronics|data\s+science|engineering/i.test(text);
  });

  // 1. Core Web Markup & Styling (HTML / CSS)
  if (['html', 'css'].includes(norm)) {
    const hasFrontendFramework = evidenceMap.has('react') || evidenceMap.has('vue') || evidenceMap.has('angular') ||
                                 evidenceMap.has('next.js') || evidenceMap.has('svelte') || evidenceMap.has('tailwind css');
    if (hasFrontendFramework) {
      return {
        hasFoundation: true,
        credit: 0.90,
        foundationSkill: 'REACT / WEB COMPONENT UI',
        reason: 'Demonstrated modern component web development (React), which inherently incorporates HTML markup and CSS styling.'
      };
    } else if (evidenceMap.has('javascript')) {
      return {
        hasFoundation: true,
        credit: 0.40,
        foundationSkill: 'JAVASCRIPT',
        reason: 'Demonstrated JavaScript programming, providing basic browser DOM and web rendering foundations.'
      };
    }
  }

  // 2. Frontend Frameworks (React, Vue, Angular, Next.js, Svelte)
  if (['react', 'vue', 'angular', 'next.js', 'svelte'].includes(norm)) {
    const hasJs = evidenceMap.has('javascript');
    const hasHtmlCss = evidenceMap.has('html') || evidenceMap.has('css');
    if (hasJs && hasHtmlCss) {
      return {
        hasFoundation: true,
        credit: 0.35,
        foundationSkill: 'JAVASCRIPT / HTML / CSS',
        reason: `Candidate demonstrates core web fundamentals (JavaScript, HTML, CSS), providing transferable web concepts, but has not demonstrated component framework experience with ${norm.toUpperCase()}.`
      };
    } else if (hasJs) {
      return {
        hasFoundation: true,
        credit: 0.25,
        foundationSkill: 'JAVASCRIPT',
        reason: `Demonstrated JavaScript fundamentals, but lacks direct ${norm.toUpperCase()} component state and lifecycle experience.`
      };
    }
  }

  // 3. Backend Runtimes & Frameworks (Node.js, Express.js)
  if (['node.js', 'express.js', 'nest.js'].includes(norm)) {
    const hasBackendLang = evidenceMap.has('java') || evidenceMap.has('python') || evidenceMap.has('c++') || evidenceMap.has('c#') || evidenceMap.has('go');
    const hasOopOrDb = evidenceMap.has('oop') || evidenceMap.has('dbms') || evidenceMap.has('mysql') || evidenceMap.has('postgresql') || evidenceMap.has('sql');
    if (hasBackendLang && hasOopOrDb) {
      const lang = evidenceMap.has('java') ? 'Java' : evidenceMap.has('python') ? 'Python' : 'C++ / OOP';
      return {
        hasFoundation: true,
        credit: 0.30,
        foundationSkill: `${lang.toUpperCase()} BACKEND / OOP`,
        reason: `Candidate has strong backend OOP and server-side programming foundation (${lang}), but has not demonstrated Node.js asynchronous event-loop runtime experience.`
      };
    }
  }

  // 4. Object-Oriented Programming (OOP)
  if (norm === 'oop') {
    const hasOopLang = evidenceMap.has('java') || evidenceMap.has('c++') || evidenceMap.has('c#') || evidenceMap.has('typescript') || evidenceMap.has('python');
    if (hasOopLang || hasCsDegree) {
      return {
        hasFoundation: true,
        credit: 0.85,
        foundationSkill: 'CLASS-BASED OOP LANGUAGES',
        reason: 'Demonstrated object-oriented architecture in typed languages and CS academic coursework.'
      };
    }
  }

  // 5. Data Structures & Algorithms (DSA)
  if (norm === 'dsa') {
    if (hasCsDegree && (evidenceMap.has('c') || evidenceMap.has('c++') || evidenceMap.has('java') || evidenceMap.has('python') || evidenceMap.has('javascript'))) {
      return {
        hasFoundation: true,
        credit: 0.75,
        foundationSkill: 'CS DEGREE CURRICULUM',
        reason: 'Computer Science degree program curriculum covers foundational data structures and algorithm analysis.'
      };
    }
  }

  // 6. Databases (MongoDB / NoSQL)
  if (['mongodb', 'cassandra', 'redis', 'elasticsearch'].includes(norm)) {
    const hasRelational = evidenceMap.has('mysql') || evidenceMap.has('postgresql') || evidenceMap.has('sql') || evidenceMap.has('dbms');
    if (hasRelational) {
      return {
        hasFoundation: true,
        credit: 0.35,
        foundationSkill: 'MYSQL / RELATIONAL DBMS',
        reason: 'Demonstrated relational database management and schema design (SQL/DBMS), providing foundational data modeling awareness for NoSQL document stores.'
      };
    }
  }

  // 7. Relational Databases (PostgreSQL / MySQL / Oracle)
  if (['postgresql', 'mysql', 'oracle'].includes(norm)) {
    const hasOtherDb = evidenceMap.has('mysql') || evidenceMap.has('postgresql') || evidenceMap.has('sql') || evidenceMap.has('dbms') || evidenceMap.has('sqlite') || evidenceMap.has('mongodb');
    if (hasOtherDb) {
      return {
        hasFoundation: true,
        credit: 0.40,
        foundationSkill: 'DATABASE MANAGEMENT',
        reason: `Candidate demonstrates solid database schema and data persistence fundamentals, providing direct conceptual alignment for ${norm.toUpperCase()}.`
      };
    }
  }

  // 8. TypeScript
  if (norm === 'typescript') {
    if (evidenceMap.has('javascript')) {
      return {
        hasFoundation: true,
        credit: 0.35,
        foundationSkill: 'JAVASCRIPT',
        reason: 'Demonstrated strong JavaScript foundation (the runtime basis of TypeScript), but has not verified static typing or interface definitions in TS.'
      };
    }
  }

  // 9. REST APIs
  if (norm === 'rest apis') {
    const hasWebLang = evidenceMap.has('javascript') || evidenceMap.has('java') || evidenceMap.has('python') || evidenceMap.has('node.js');
    const hasHttpKnowledge = evidenceMap.has('html') || evidenceMap.has('computer networks') || evidenceMap.has('express.js');
    if (hasWebLang && hasHttpKnowledge) {
      return {
        hasFoundation: true,
        credit: 0.40,
        foundationSkill: 'CLIENT-SERVER / WEB ARCHITECTURE',
        reason: 'Demonstrated client-server web application architecture, but explicit RESTful endpoint design patterns were not highlighted.'
      };
    }
  }

  // 10. Cloud Platforms (AWS, GCP, Azure) - requires infrastructure/containerization foundation
  if (['aws', 'gcp', 'azure'].includes(norm)) {
    const hasInfrastructure = evidenceMap.has('docker') || evidenceMap.has('kubernetes') || evidenceMap.has('terraform') || evidenceMap.has('ci/cd') || evidenceMap.has('linux');
    if (hasInfrastructure) {
      return {
        hasFoundation: true,
        credit: 0.30,
        foundationSkill: 'CONTAINERIZATION / DEVOPS',
        reason: `Candidate demonstrates containerization and deployment fundamentals, providing transferable infrastructure awareness for ${norm.toUpperCase()}.`
      };
    }
  }

  // 11. Embedded Systems (ARM, STM32, RTOS, Firmware)
  if (['arm cortex-m', 'stm32', 'freertos', 'rtos', 'device drivers', 'bare-metal firmware'].includes(norm)) {
    if (evidenceMap.has('c') || evidenceMap.has('c++')) {
      return {
        hasFoundation: true,
        credit: 0.35,
        foundationSkill: 'C / SYSTEMS PROGRAMMING',
        reason: `Demonstrated low-level systems programming in C/C++, providing transferable memory and register fundamentals for ${norm.toUpperCase()}.`
      };
    }
  }

  // 12. Operating Systems & RTOS
  if (['operating systems', 'os', 'rtos'].includes(norm)) {
    if (evidenceMap.has('freertos') || evidenceMap.has('rtos') || evidenceMap.has('embedded linux') || evidenceMap.has('linux')) {
      return {
        hasFoundation: true,
        credit: 0.95,
        foundationSkill: 'FREERTOS / EMBEDDED OS',
        reason: 'Demonstrated real-time operating system kernel tasks, scheduling, and system calls.'
      };
    } else if (evidenceMap.has('c') || evidenceMap.has('c++')) {
      return {
        hasFoundation: true,
        credit: 0.40,
        foundationSkill: 'C / SYSTEMS CONCEPTS',
        reason: 'Demonstrated low-level systems programming fundamentals in C/C++.'
      };
    }
  }

  // 13. Software Engineering
  if (norm === 'software engineering') {
    if (hasCsDegree || evidenceMap.has('git') || evidenceMap.has('oop')) {
      return {
        hasFoundation: true,
        credit: 0.90,
        foundationSkill: 'CS DEGREE / SOFTWARE FUNDAMENTALS',
        reason: 'Demonstrated software development lifecycle and engineering principles via academic curriculum or version control.'
      };
    }
  }

  return { hasFoundation: false, credit: 0, foundationSkill: null, reason: 'No verified direct or foundational evidence found.' };
};

/**
 * Main Centralized Deterministic Matching Engine
 * Version 3.0.0 (Evidence-Weighted 45 / 20 / 15 / 10 / 10 Architecture)
 */
const calculateJobMatch = (resumeInput = {}, jobInput = {}) => {
  const resume = typeof resumeInput === 'string' ? { rawText: resumeInput } : (resumeInput || {});
  const job = typeof jobInput === 'string' ? { description: jobInput } : (jobInput || {});

  // 1. Guard against non-resume documents (e.g. lesson plan, syllabus, homework)
  if (resume.documentType && resume.documentType !== 'resume' && resume.documentType !== 'profile') {
    return {
      matchScore: 0,
      confidence: 'low',
      isResume: false,
      documentType: resume.documentType,
      targetRole: 'N/A (Academic Document)',
      roleDifficulty: 'Entry-Level',
      matchedSkills: [],
      directMatches: [],
      partialMatches: [],
      missingSkills: [],
      missingRequiredSkills: [],
      missingPreferredSkills: [],
      softSkillsMatched: [],
      softSkillsMissing: [],
      relevantProjects: [],
      relevantExperience: [],
      importantRequirementsNotDemonstrated: ['Valid candidate resume required for job matching.'],
      categoryBreakdown: {
        requiredSkills: { score: 0, maxWeight: 45, percentage: 0, label: 'Required Technical Skills (45%)' },
        projectEvidence: { score: 0, maxWeight: 20, percentage: 0, label: 'Projects & Responsibilities (20%)' },
        csFoundations: { score: 0, maxWeight: 15, percentage: 0, label: 'Core CS Foundations (15%)' },
        educationExperience: { score: 0, maxWeight: 10, percentage: 0, label: 'Education & Experience Alignment (10%)' },
        preferredSkills: { score: 0, maxWeight: 10, percentage: 0, label: 'Preferred Qualifications (10%)' }
      },
      scoreBreakdown: {
        technicalSkillCoverage: 0,
        preferredCoverage: 0,
        experienceAlignment: 0,
        educationAlignment: 0,
        softSkillCoverage: 0,
        keywordMatchRatio: 0,
        requiredSkillsScore: 0,
        preferredSkillsScore: 0,
        experienceAlignmentScore: 0,
        projectImplementationScore: 0,
        educationCertificationScore: 0,
        softSkillScore: 0,
        csFoundationsScore: 0,
        projectEvidenceScore: 0
      },
      recommendations: [
        `Upload a valid resume/CV. The current document is classified as ${resume.documentType.replace('_', ' ')}.`
      ],
      learningRoadmap: [],
      summary: `Document is an academic ${resume.documentType.replace('_', ' ')}, not a candidate resume. Suitability score is 0%.`,
      algorithmVersion: '3.1.0-strict-evidence'
    };
  }

  // 2. Strict Job Description Validation Guard
  const jdTextToValidate = (job.description || job.requirements || '').trim();
  const jdValidation = validateJobDescription(jdTextToValidate);
  if (!jdValidation.isValid) {
    return {
      matchScore: 0,
      confidence: 'low',
      isResume: true,
      isJdValid: false,
      validationError: jdValidation.message,
      validationReason: jdValidation.reason,
      documentType: resume.documentType || 'resume',
      targetRole: 'Invalid Job Description',
      roleDifficulty: 'N/A',
      matchedSkills: [],
      directMatches: [],
      partialMatches: [],
      missingSkills: [],
      missingRequiredSkills: [],
      missingPreferredSkills: [],
      softSkillsMatched: [],
      softSkillsMissing: [],
      relevantProjects: [],
      relevantExperience: [],
      importantRequirementsNotDemonstrated: [],
      categoryBreakdown: {
        requiredSkills: { score: 0, maxWeight: 45, percentage: 0, label: 'Required Technical Skills (45%)' },
        relevantExperience: { score: 0, maxWeight: 25, percentage: 0, label: 'Relevant Experience & Responsibilities (25%)' },
        projectEvidence: { score: 0, maxWeight: 20, percentage: 0, label: 'Project Evidence & Implementation (20%)' },
        educationQualifications: { score: 0, maxWeight: 10, percentage: 0, label: 'Education & Qualifications (10%)' },
        csFoundations: { score: 0, maxWeight: 15, percentage: 0, label: 'Core CS Foundations (15%)' },
        educationExperience: { score: 0, maxWeight: 10, percentage: 0, label: 'Education Alignment (10%)' },
        preferredSkills: { score: 0, maxWeight: 10, percentage: 0, label: 'Preferred Qualifications (10%)' }
      },
      scoreBreakdown: {
        requiredSkillsScore: 0,
        relevantExperienceScore: 0,
        projectEvidenceScore: 0,
        educationQualificationsScore: 0,
        technicalSkillCoverage: 0,
        experienceAlignment: 0,
        educationAlignment: 0,
        keywordMatchRatio: 0,
        csFoundationsScore: 0,
        educationCertificationScore: 0,
        preferredSkillsScore: 0
      },
      recommendations: [
        'Please enter a valid job description containing meaningful role requirements.'
      ],
      learningRoadmap: [],
      summary: jdValidation.message || USER_FACING_ERROR_MESSAGE,
      algorithmVersion: '3.1.0-strict-evidence'
    };
  }

  // 3. Resume Content Availability Guard
  const hasSkills = Array.isArray(resume.skills) && resume.skills.length > 0;
  const hasRawText = resume.rawText && typeof resume.rawText === 'string' && resume.rawText.trim().length >= 20;
  const hasExp = Array.isArray(resume.experience) && resume.experience.length > 0;
  const hasProj = Array.isArray(resume.projects) && resume.projects.length > 0;
  const hasEdu = Array.isArray(resume.education) && resume.education.length > 0;

  if (!hasSkills && !hasRawText && !hasExp && !hasProj && !hasEdu) {
    return {
      matchScore: 0,
      confidence: 'low',
      isResume: false,
      isResumeValid: false,
      validationError: 'The selected resume contains no readable content or extractable skills. Please select or upload a valid resume.',
      documentType: 'unknown',
      targetRole: 'N/A',
      roleDifficulty: 'N/A',
      matchedSkills: [],
      directMatches: [],
      partialMatches: [],
      missingSkills: [],
      missingRequiredSkills: [],
      missingPreferredSkills: [],
      softSkillsMatched: [],
      softSkillsMissing: [],
      relevantProjects: [],
      relevantExperience: [],
      importantRequirementsNotDemonstrated: [],
      categoryBreakdown: {
        requiredSkills: { score: 0, maxWeight: 45, percentage: 0, label: 'Required Technical Skills (45%)' },
        relevantExperience: { score: 0, maxWeight: 25, percentage: 0, label: 'Relevant Experience & Responsibilities (25%)' },
        projectEvidence: { score: 0, maxWeight: 20, percentage: 0, label: 'Project Evidence & Implementation (20%)' },
        educationQualifications: { score: 0, maxWeight: 10, percentage: 0, label: 'Education & Qualifications (10%)' },
        csFoundations: { score: 0, maxWeight: 15, percentage: 0, label: 'Core CS Foundations (15%)' },
        educationExperience: { score: 0, maxWeight: 10, percentage: 0, label: 'Education Alignment (10%)' },
        preferredSkills: { score: 0, maxWeight: 10, percentage: 0, label: 'Preferred Qualifications (10%)' }
      },
      scoreBreakdown: {
        requiredSkillsScore: 0,
        relevantExperienceScore: 0,
        projectEvidenceScore: 0,
        educationQualificationsScore: 0,
        technicalSkillCoverage: 0,
        experienceAlignment: 0,
        educationAlignment: 0,
        keywordMatchRatio: 0,
        csFoundationsScore: 0,
        educationCertificationScore: 0,
        preferredSkillsScore: 0
      },
      recommendations: [
        'Upload or select a resume with readable content and verified skills.'
      ],
      learningRoadmap: [],
      summary: 'The selected resume contains no readable content or extractable skills. Please select or upload a valid resume.',
      algorithmVersion: '3.1.0-strict-evidence'
    };
  }

  // Extract candidate declared skills to ensure they are recognized in JD
  const candidateDeclaredSkills = Array.isArray(resume.skills)
    ? resume.skills.map(s => typeof s === 'object' ? s.name : s).filter(Boolean)
    : [];

  const {
    targetRole,
    requiredSkills,
    preferredSkills,
    softSkills,
    allJdSkills,
    isJuniorRole,
    isSeniorRole,
    requiresDegree
  } = extractRequirementsFromJd(job, candidateDeclaredSkills);

  const { evidenceMap, candidateSoftSkills } = extractCandidateSkillEvidence(resume);

  // 2. Count genuinely recognized technical skills (excluding general non-technical keywords)
  const technicalSkillsRecognized = Array.from(evidenceMap.keys()).filter(k => categorizeSkill(k) !== 'generalTechnical');
  const candidateTechnicalSkillCount = technicalSkillsRecognized.length;

  const candidateProjects = Array.isArray(resume.projects) ? resume.projects : [];
  const candidateExperiences = Array.isArray(resume.experience) ? resume.experience : [];
  const educations = Array.isArray(resume.education) ? resume.education : [];
  const hasCsDegree = educations.some(ed => {
    const text = `${ed.degree || ''} ${ed.fieldOfStudy || ''} ${ed.institution || ''}`.toLowerCase();
    return /computer\s+science|software\s+engineering|information\s+technology|computer\s+engineering|electrical|electronics|data\s+science|engineering/i.test(text);
  });

  const isCandidateEmpty = candidateTechnicalSkillCount === 0 && candidateProjects.length === 0 && candidateExperiences.length === 0;

  if (isCandidateEmpty) {
    return {
      matchScore: 0,
      confidence: 'low',
      isResume: true,
      documentType: 'resume',
      targetRole,
      roleDifficulty: isJuniorRole ? 'Entry-Level' : isSeniorRole ? 'Challenging' : 'Moderate',
      matchedSkills: [],
      directMatches: [],
      partialMatches: [],
      missingSkills: requiredSkills.map(s => s.toUpperCase()),
      missingRequiredSkills: requiredSkills.map(s => s.toUpperCase()),
      missingPreferredSkills: preferredSkills.map(s => s.toUpperCase()),
      softSkillsMatched: [],
      softSkillsMissing: softSkills.map(s => s.toUpperCase()),
      relevantProjects: [],
      relevantExperience: [],
      importantRequirementsNotDemonstrated: requiredSkills.map(s => s.toUpperCase()),
      categoryBreakdown: {
        requiredSkills: { score: 0, maxWeight: 45, percentage: 0, label: 'Required Technical Skills (45%)' },
        projectEvidence: { score: 0, maxWeight: 20, percentage: 0, label: 'Projects & Responsibilities (20%)' },
        csFoundations: { score: 0, maxWeight: 15, percentage: 0, label: 'Core CS Foundations (15%)' },
        educationExperience: { score: 0, maxWeight: 10, percentage: 0, label: 'Education & Experience Alignment (10%)' },
        preferredSkills: { score: 0, maxWeight: 10, percentage: 0, label: 'Preferred Qualifications (10%)' }
      },
      scoreBreakdown: {
        technicalSkillCoverage: 0,
        preferredCoverage: 0,
        experienceAlignment: 0,
        educationAlignment: 0,
        softSkillCoverage: 0,
        keywordMatchRatio: 0,
        requiredSkillsScore: 0,
        preferredSkillsScore: 0,
        experienceAlignmentScore: 0,
        projectImplementationScore: 0,
        educationCertificationScore: 0,
        softSkillScore: 0,
        csFoundationsScore: 0,
        projectEvidenceScore: 0
      },
      recommendations: [
        'Upload or add technical skills, work experience, and software projects to your resume profile.'
      ],
      learningRoadmap: [],
      summary: 'No verified technical skills or experience found on resume. Match score is 0%.',
      algorithmVersion: '3.1.0-strict-evidence'
    };
  }

  // =========================================================================
  // PILLAR 1: REQUIRED TECHNICAL SKILLS (Weight: 45%)
  // =========================================================================
  const directMatches = [];
  const partialMatches = [];
  const missingRequired = [];
  let earnedRequiredPoints = 0;

  if (requiredSkills.length > 0) {
    requiredSkills.forEach(req => {
      if (evidenceMap.has(req)) {
        const ev = evidenceMap.get(req);
        const credit = ev.score >= 0.9 ? 1.0 : 0.85;
        earnedRequiredPoints += credit;
        directMatches.push({
          skill: req.toUpperCase(),
          status: 'Direct Match',
          creditPercentage: Math.round(credit * 100),
          source: ev.sources.join(', '),
          evidence: ev.snippets[0] || `Claimed in ${ev.sources[0]}`,
          reason: `Directly verified with ${Math.round(credit * 100)}% credit from ${ev.sources[0]}.`
        });
      } else {
        const foundation = evaluateRelatedFoundation(req, evidenceMap, resume);
        if (foundation.hasFoundation) {
          earnedRequiredPoints += foundation.credit;
          partialMatches.push({
            skill: req.toUpperCase(),
            status: 'Related Foundation',
            creditPercentage: Math.round(foundation.credit * 100),
            foundationSkill: foundation.foundationSkill,
            reason: foundation.reason
          });
        } else {
          missingRequired.push(req.toUpperCase());
        }
      }
    });
  }

  // Preferred skills tracking
  const missingPreferred = [];
  const matchedPreferredSkills = [];
  if (preferredSkills.length > 0) {
    preferredSkills.forEach(pref => {
      if (evidenceMap.has(pref)) {
        matchedPreferredSkills.push(pref.toUpperCase());
      } else {
        missingPreferred.push(pref.toUpperCase());
      }
    });
  }

  // Supporting credit from preferred skills (up to 45 cap)
  let preferredBonus = 0;
  if (preferredSkills.length > 0 && matchedPreferredSkills.length > 0) {
    preferredBonus = (matchedPreferredSkills.length / preferredSkills.length) * 5;
  }
  const requiredRatio = requiredSkills.length > 0 ? (earnedRequiredPoints / requiredSkills.length) : 0;
  const requiredSkillsScore = Math.min(45, Math.round(requiredRatio * 45 + preferredBonus));

  const allTargetSkills = Array.isArray(allJdSkills) && allJdSkills.length > 0 ? allJdSkills : [...requiredSkills, ...preferredSkills];

  // =========================================================================
  // PILLAR 2: RELEVANT EXPERIENCE & RESPONSIBILITIES (Weight: 25%)
  // =========================================================================
  const relevantExperience = [];
  candidateExperiences.forEach(exp => {
    const text = `${exp.role || ''} ${exp.company || ''} ${exp.description || ''}`.toLowerCase();
    const matchingSkills = allTargetSkills.filter(s => {
      const escaped = s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
      return regex.test(text);
    });
    if (matchingSkills.length > 0) {
      relevantExperience.push({
        role: exp.role || 'Role',
        company: exp.company || 'Organization',
        matchingSkills: matchingSkills.slice(0, 4)
      });
    }
  });

  let relevantExperienceScore = 0;
  if (relevantExperience.length >= 2) {
    relevantExperienceScore = 25;
  } else if (relevantExperience.length === 1) {
    relevantExperienceScore = isJuniorRole ? 22 : 18;
  } else if (isJuniorRole && candidateTechnicalSkillCount >= 5) {
    // For entry-level / junior candidates with no commercial work history,
    // verified technical skills demonstrate academic/applied responsibility
    relevantExperienceScore = 12;
  } else {
    relevantExperienceScore = 0;
  }

  // =========================================================================
  // PILLAR 3: PROJECT EVIDENCE & PRACTICAL IMPLEMENTATION (Weight: 20%)
  // =========================================================================
  let projectEvidenceScore = 0;
  const relevantProjects = [];

  candidateProjects.forEach(proj => {
    const projTech = Array.isArray(proj.technologies) ? proj.technologies.map(normalizeSkill) : [];
    const text = `${proj.title || ''} ${proj.description || ''}`.toLowerCase();
    const matchingTech = allTargetSkills.filter(ts => {
      if (projTech.includes(ts)) return true;
      const escaped = ts.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(^|[^a-zA-Z0-9_])${escaped}([^a-zA-Z0-9_]|$)`, 'i');
      return regex.test(text);
    });

    if (matchingTech.length > 0) {
      relevantProjects.push({
        title: proj.title || 'Project',
        matchingTech,
        description: proj.description || ''
      });
    }
  });

  if (relevantProjects.length >= 2) {
    projectEvidenceScore = 20;
  } else if (relevantProjects.length === 1) {
    projectEvidenceScore = 15;
  } else {
    projectEvidenceScore = 0;
  }

  // =========================================================================
  // PILLAR 4: EDUCATION & QUALIFICATIONS (Weight: 10%)
  // =========================================================================
  let educationQualificationsScore = 0;
  if (hasCsDegree) {
    educationQualificationsScore = 10;
  } else if (educations.length > 0 && candidateTechnicalSkillCount > 0) {
    educationQualificationsScore = 6;
  } else {
    educationQualificationsScore = 0;
  }

  // =========================================================================
  // OVERALL FIT SCORE & ZERO-MATCH GUARD
  // =========================================================================
  const hasAnyRelevantEvidence = (
    earnedRequiredPoints > 0 ||
    matchedPreferredSkills.length > 0 ||
    relevantProjects.length > 0 ||
    relevantExperience.length > 0
  );

  let totalScore = 0;
  let finalRequiredSkillsScore = requiredSkillsScore;
  let finalRelevantExperienceScore = relevantExperienceScore;
  let finalProjectEvidenceScore = projectEvidenceScore;
  let finalEducationQualificationsScore = educationQualificationsScore;

  if (!hasAnyRelevantEvidence) {
    totalScore = 0;
    finalRequiredSkillsScore = 0;
    finalRelevantExperienceScore = 0;
    finalProjectEvidenceScore = 0;
    finalEducationQualificationsScore = 0;
  } else {
    totalScore = Math.min(100, Math.max(0, Math.round(
      finalRequiredSkillsScore + finalRelevantExperienceScore + finalProjectEvidenceScore + finalEducationQualificationsScore
    )));
  }

  // Evaluate Core CS Foundations (DSA, OOP, DBMS, Git, Systems, CS Degree)
  let csFoundationsCount = 0;
  if (evidenceMap.has('dsa')) csFoundationsCount++;
  if (evidenceMap.has('oop')) csFoundationsCount++;
  if (evidenceMap.has('dbms') || evidenceMap.has('mysql') || evidenceMap.has('postgresql') || evidenceMap.has('sql')) csFoundationsCount++;
  if (evidenceMap.has('git')) csFoundationsCount++;
  if (evidenceMap.has('operating systems') || evidenceMap.has('computer networks') || evidenceMap.has('c') || evidenceMap.has('c++')) csFoundationsCount++;
  if (hasCsDegree) csFoundationsCount += 2;
  const csFoundationsScore = hasAnyRelevantEvidence ? Math.min(15, Math.round((csFoundationsCount / 5) * 15)) : 0;

  const educationExperienceScore = hasAnyRelevantEvidence ? (hasCsDegree ? 10 : (educations.length > 0 ? 6 : 0)) : 0;

  const technicalSkillCoverage = Math.round(requiredRatio * 100);
  const preferredCoverage = preferredSkills.length > 0
    ? Math.round((matchedPreferredSkills.length / preferredSkills.length) * 100)
    : Math.min(100, candidateTechnicalSkillCount * 10);
  const experienceAlignment = Math.round((finalRelevantExperienceScore / 25) * 100);
  const educationAlignment = Math.round((finalEducationQualificationsScore / 10) * 100);
  const softSkillCoverage = softSkills.length > 0
    ? Math.round((Array.from(candidateSoftSkills).filter(s => softSkills.includes(s)).length / softSkills.length) * 100)
    : (candidateSoftSkills.size > 0 ? 85 : 60);

  const totalPossibleKeywords = Math.max(1, allJdSkills.length);
  const totalMatchedCount = directMatches.length + partialMatches.length + matchedPreferredSkills.length;
  const keywordMatchRatio = Math.min(100, Math.round((totalMatchedCount / totalPossibleKeywords) * 100));

  let roleDifficulty = 'Moderate';
  if (isSeniorRole || requiredSkills.length > 8) {
    roleDifficulty = 'Challenging';
  } else if (isJuniorRole) {
    roleDifficulty = 'Entry-Level';
  }

  let confidence = 'high';
  if (candidateTechnicalSkillCount < 3 || requiredSkills.length === 0) {
    confidence = 'low';
  } else if (candidateTechnicalSkillCount < 6 || missingRequired.length > 4) {
    confidence = 'medium';
  }

  const recommendations = [];
  if (missingRequired.length > 0) {
    recommendations.push(
      `Acquire and document hands-on implementation in required core stack: ${missingRequired.slice(0, 3).join(', ')}.`
    );
  }
  if (partialMatches.length > 0) {
    const topPartial = partialMatches[0];
    recommendations.push(
      `Build a dedicated project using ${topPartial.skill} to convert your related foundation into direct verified framework experience.`
    );
  }
  if (missingPreferred.length > 0) {
    recommendations.push(
      `Gain working familiarity with bonus tools (${missingPreferred.slice(0, 2).join(', ')}) to differentiate your profile.`
    );
  }
  if (relevantProjects.length < 2) {
    recommendations.push(
      'Document at least 2 full-stack projects featuring clean Git commits, unit tests, and live deployment links.'
    );
  }
  if (recommendations.length < 3) {
    recommendations.push(
      'Prepare STAR behavioral stories showcasing engineering trade-offs, debugging wins, and architecture decisions.'
    );
  }

  const learningRoadmap = [];
  missingRequired.slice(0, 2).forEach((skill) => {
    learningRoadmap.push({
      topic: skill,
      importance: 'High Priority',
      duration: '1-2 Weeks',
      action: `Complete architectural tutorials and construct an end-to-end feature using ${skill}.`
    });
  });
  partialMatches.slice(0, 2).forEach((partial) => {
    learningRoadmap.push({
      topic: partial.skill,
      importance: 'Recommended',
      duration: '2-3 Weeks',
      action: `Bridge your ${partial.foundationSkill} foundation by building component-driven services in ${partial.skill}.`
    });
  });
  if (missingPreferred.length > 0 && learningRoadmap.length < 4) {
    learningRoadmap.push({
      topic: missingPreferred[0],
      importance: 'Optional Boost',
      duration: '1 Week',
      action: `Deploy a containerized environment using ${missingPreferred[0]}.`
    });
  }

  const allMatchedSkills = [...directMatches.map(d => d.skill), ...matchedPreferredSkills];

  const summary = !hasAnyRelevantEvidence
    ? 'The job description is valid, but the selected resume contains no matching technical skills, relevant projects, or domain experience for this role. Fit score is 0%.'
    : totalScore >= 75
    ? `Strong candidate alignment (${totalScore}%) for ${targetRole}. Verified direct competencies in ${directMatches.slice(0, 3).map(d => d.skill).join(', ') || 'target stack'}.`
    : totalScore >= 45
    ? `Moderate alignment (${totalScore}%) for ${targetRole}. Practical evidence identified with transferable competencies. Bridge gaps in ${missingRequired.slice(0, 2).join(', ') || 'specialized tools'}.`
    : `Low technical alignment (${totalScore}%) for ${targetRole}. Candidate lacks verified core requirements for this position.`;

  return {
    matchScore: totalScore,
    targetRole,
    confidence,
    isResume: true,
    documentType: resume.documentType || 'resume',
    roleDifficulty,
    matchedSkills: allMatchedSkills,
    directMatches,
    partialMatches,
    missingSkills: missingRequired,
    missingRequiredSkills: missingRequired,
    missingPreferredSkills: missingPreferred,
    softSkillsMatched: Array.from(candidateSoftSkills).map(s => s.toUpperCase()),
    softSkillsMissing: softSkills.filter(s => !candidateSoftSkills.has(s)).map(s => s.toUpperCase()),
    relevantProjects,
    relevantExperience,
    importantRequirementsNotDemonstrated: missingRequired,
    categoryBreakdown: {
      requiredSkills: { score: finalRequiredSkillsScore, maxWeight: 45, percentage: Math.round((finalRequiredSkillsScore / 45) * 100), label: 'Required Technical Skills (45%)' },
      relevantExperience: { score: finalRelevantExperienceScore, maxWeight: 25, percentage: Math.round((finalRelevantExperienceScore / 25) * 100), label: 'Relevant Experience & Responsibilities (25%)' },
      projectEvidence: { score: finalProjectEvidenceScore, maxWeight: 20, percentage: Math.round((finalProjectEvidenceScore / 20) * 100), label: 'Project Evidence & Implementation (20%)' },
      educationQualifications: { score: finalEducationQualificationsScore, maxWeight: 10, percentage: Math.round((finalEducationQualificationsScore / 10) * 100), label: 'Education & Qualifications (10%)' },
      // Backward compatibility aliases
      csFoundations: { score: csFoundationsScore, maxWeight: 15, percentage: Math.round((csFoundationsScore / 15) * 100), label: 'Core CS Foundations (15%)' },
      educationExperience: { score: educationExperienceScore, maxWeight: 10, percentage: Math.round((educationExperienceScore / 10) * 100), label: 'Education Alignment (10%)' },
      preferredSkills: { score: Math.round(preferredBonus), maxWeight: 10, percentage: Math.round((preferredBonus / 5) * 100), label: 'Preferred Qualifications (10%)' }
    },
    scoreBreakdown: {
      technicalSkillCoverage,
      preferredCoverage: preferredSkills.length > 0
        ? Math.round((matchedPreferredSkills.length / preferredSkills.length) * 100)
        : Math.min(100, candidateTechnicalSkillCount * 10),
      experienceAlignment: Math.round((finalRelevantExperienceScore / 25) * 100),
      educationAlignment: Math.round((finalEducationQualificationsScore / 10) * 100),
      softSkillCoverage,
      keywordMatchRatio,
      requiredSkillsScore: finalRequiredSkillsScore,
      relevantExperienceScore: finalRelevantExperienceScore,
      experienceAlignmentScore: finalRelevantExperienceScore,
      projectEvidenceScore: finalProjectEvidenceScore,
      projectImplementationScore: finalProjectEvidenceScore,
      educationQualificationsScore: finalEducationQualificationsScore,
      educationCertificationScore: finalEducationQualificationsScore,
      csFoundationsScore,
      educationExperienceScore,
      preferredSkillsScore: Math.round(preferredBonus),
      softSkillScore: Math.round((softSkillCoverage / 100) * 10)
    },
    recommendations: recommendations.slice(0, 5),
    learningRoadmap: learningRoadmap.slice(0, 5),
    summary,
    algorithmVersion: '3.1.0-strict-evidence'
  };
};

module.exports = {
  calculateJobMatch,
  extractRequirementsFromJd,
  extractCandidateSkillEvidence,
  inferTargetRoleFromJd,
  evaluateRelatedFoundation,
  normalizeSkill,
  categorizeSkill,
  SKILL_ALIASES,
  SKILL_CATEGORIES
};
