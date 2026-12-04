const Company = require('../models/Company');
const JobRole = require('../models/JobRole');
const PrepProgress = require('../models/PrepProgress');
const Profile = require('../models/Profile');
const Resume = require('../models/Resume');
const aiService = require('./aiService');

/**
 * Normalizes text for similarity comparison (lowercase, alphanumeric only)
 */
function normalizeText(text) {
  if (!text || typeof text !== 'string') return '';
  return text.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Jaccard token similarity between two strings
 */
function tokenSimilarity(str1, str2) {
  const tokens1 = new Set(normalizeText(str1).split(' ').filter(t => t.length > 2));
  const tokens2 = new Set(normalizeText(str2).split(' ').filter(t => t.length > 2));
  if (tokens1.size === 0 || tokens2.size === 0) return 0;

  let intersection = 0;
  for (const token of tokens1) {
    if (tokens2.has(token)) intersection++;
  }
  const union = new Set([...tokens1, ...tokens2]).size;
  return union > 0 ? intersection / union : 0;
}

/**
 * Normalizes user-selected difficulty into standard 4 preparation modes
 */
function normalizeDifficultyMode(rawDiff) {
  if (!rawDiff || typeof rawDiff !== 'string') return 'Beginner / Fresher';
  const lower = rawDiff.trim().toLowerCase();
  if (lower.includes('beginner') || lower.includes('fresher')) return 'Beginner / Fresher';
  if (lower === 'easy') return 'Easy';
  if (lower.includes('intermediate') || lower === 'medium') return 'Intermediate';
  if (lower.includes('advanced') || lower === 'hard') return 'Advanced';
  return 'Beginner / Fresher';
}

/**
 * Retrieves paginated companies with filter metadata
 * Default limit set to 100 to ensure all verified companies are discoverable without truncation
 */
async function getCompanies({ search = '', industry = '', hiringCategory = '', page = 1, limit = 100 } = {}) {
  const query = { isActive: { $ne: false } };

  if (search && search.trim()) {
    const sRegex = new RegExp(search.trim(), 'i');
    query.$or = [
      { name: sRegex },
      { industry: sRegex },
      { 'techAreas': sRegex },
      { 'majorProducts': sRegex },
      { headquarters: sRegex }
    ];
  }

  if (industry && industry !== 'all') {
    query.industry = new RegExp(`^${industry.trim()}$`, 'i');
  }

  if (hiringCategory && hiringCategory !== 'all') {
    query.hiringCategory = hiringCategory;
  }

  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.min(200, Math.max(1, parseInt(limit, 10) || 100));
  const skip = (p - 1) * l;

  const [companies, total, allIndustries, allCategories] = await Promise.all([
    Company.find(query)
      .select('name slug industry hiringCategory companySize headquarters website careersUrl majorProducts techAreas commonJobFamilies verificationStatus logo')
      .sort({ name: 1 })
      .skip(skip)
      .limit(l)
      .lean(),
    Company.countDocuments(query),
    Company.distinct('industry', { isActive: { $ne: false } }),
    Company.distinct('hiringCategory', { isActive: { $ne: false } })
  ]);

  return {
    companies,
    pagination: {
      total,
      page: p,
      limit: l,
      totalPages: Math.ceil(total / l)
    },
    filters: {
      industries: allIndustries.filter(Boolean).sort(),
      hiringCategories: allCategories.filter(Boolean).sort()
    }
  };
}

/**
 * Retrieves paginated job roles with filter metadata
 */
async function getRoles({ search = '', jobFamily = '', page = 1, limit = 100 } = {}) {
  const query = { isActive: { $ne: false } };

  if (search && search.trim()) {
    const sRegex = new RegExp(search.trim(), 'i');
    query.$or = [
      { title: sRegex },
      { overview: sRegex },
      { requiredSkills: sRegex },
      { toolsAndTechnologies: sRegex }
    ];
  }

  if (jobFamily && jobFamily !== 'all') {
    query.jobFamily = jobFamily;
  }

  const p = Math.max(1, parseInt(page, 10) || 1);
  const l = Math.min(200, Math.max(1, parseInt(limit, 10) || 100));
  const skip = (p - 1) * l;

  const [roles, total, allFamilies] = await Promise.all([
    JobRole.find(query)
      .select('title slug jobFamily overview requiredSkills toolsAndTechnologies assessmentCategories commonInterviewTopics')
      .sort({ jobFamily: 1, title: 1 })
      .skip(skip)
      .limit(l)
      .lean(),
    JobRole.countDocuments(query),
    JobRole.distinct('jobFamily', { isActive: { $ne: false } })
  ]);

  return {
    roles,
    pagination: {
      total,
      page: p,
      limit: l,
      totalPages: Math.ceil(total / l)
    },
    filters: {
      jobFamilies: allFamilies.filter(Boolean)
    }
  };
}

/**
 * Computes skill gaps and readiness score between user skills and role skills
 */
function analyzeSkillGaps(role, candidateSkills = [], difficulty = 'Beginner / Fresher') {
  const normalizedCandidate = candidateSkills
    .map(s => (typeof s === 'string' ? s.trim().toLowerCase() : ''))
    .filter(Boolean);

  const reqSkills = role.requiredSkills || [];
  const prefSkills = role.preferredSkills || [];
  const tools = role.toolsAndTechnologies || [];

  const checkMatch = (targetSkill) => {
    const targetNorm = targetSkill.toLowerCase().trim();
    return normalizedCandidate.some(cand => {
      if (cand === targetNorm) return true;
      if (cand.length > 3 && targetNorm.includes(cand)) return true;
      if (targetNorm.length > 3 && cand.includes(targetNorm)) return true;
      return false;
    });
  };

  const matchedRequired = reqSkills.filter(s => checkMatch(s));
  const missingRequired = reqSkills.filter(s => !checkMatch(s));

  const matchedPreferred = prefSkills.filter(s => checkMatch(s));
  const missingPreferred = prefSkills.filter(s => !checkMatch(s));

  const matchedTools = tools.filter(s => checkMatch(s));
  const missingTools = tools.filter(s => !checkMatch(s));

  // Score calculation:
  // Base 25 points minimum
  // Required skills weight: 55%
  // Preferred skills weight: 15%
  // Tools weight: 10%
  const reqRatio = reqSkills.length > 0 ? (matchedRequired.length / reqSkills.length) : 0.8;
  const prefRatio = prefSkills.length > 0 ? (matchedPreferred.length / prefSkills.length) : 0.5;
  const toolRatio = tools.length > 0 ? (matchedTools.length / tools.length) : 0.5;

  const rawScore = 20 + Math.round(reqRatio * 55 + prefRatio * 15 + toolRatio * 10);
  const readinessScore = Math.min(96, Math.max(22, rawScore));

  let readinessLevel = 'High Alignment';
  let readinessAdvisory = '';

  if (difficulty === 'Beginner / Fresher') {
    if (readinessScore >= 60) {
      readinessLevel = 'Fresher Ready';
      readinessAdvisory = 'Strong fundamental foundation for entry-level / campus hiring rounds. Focus on clear verbal explanations and basic coding speed.';
    } else {
      readinessLevel = 'Foundations Needed';
      readinessAdvisory = 'Focus on core syntax, simple OOP definitions, and basic SQL queries before applying to entry-level rounds.';
    }
  } else if (difficulty === 'Easy') {
    if (readinessScore >= 70) {
      readinessLevel = 'Solid Alignment';
      readinessAdvisory = 'Good practical baseline. Practice straightforward coding exercises, input edge cases, and unit tests.';
    } else {
      readinessLevel = 'Practice Needed';
      readinessAdvisory = 'Review core data structures and simple debugging exercises to build fluency.';
    }
  } else if (difficulty === 'Intermediate') {
    if (readinessScore >= 75) {
      readinessLevel = 'Competitive Fit';
      readinessAdvisory = 'Strong match for standard mid-level industry interviews. Focus on moderate algorithmic challenges, API design, and DB indexing.';
    } else {
      readinessLevel = 'Moderate Gap';
      readinessAdvisory = 'Strengthen system design basics, asynchronous concepts, and moderate problem solving.';
    }
  } else { // Advanced
    if (readinessScore >= 80) {
      readinessLevel = 'Advanced Ready';
      readinessAdvisory = 'Exceptional coverage. Focus on high-concurrency architecture tradeoffs, complex DSA optimization, and leadership STAR stories.';
    } else {
      readinessLevel = 'High Gap for Advanced';
      readinessAdvisory = 'Advanced level requires deep mastery of distributed systems, concurrency primitives, and complex graph/DP algorithms.';
    }
  }

  return {
    readinessScore,
    readinessLevel,
    readinessAdvisory,
    matchedSkills: matchedRequired,
    missingSkills: missingRequired,
    matchedPreferred,
    missingPreferred,
    matchedTools,
    missingTools,
    totalRequiredCount: reqSkills.length,
    totalCandidateSkillsCount: normalizedCandidate.length
  };
}

/**
 * Builds difficulty-specific questions and rubrics tailored to Company, Role, and Preparation Mode
 */
function generateDifficultySpecificQuestions(company, role, difficulty) {
  const cName = company.name;
  const rTitle = role.title;
  const primaryLang = (role.requiredSkills || [])[0] || 'programming';
  const secondarySkill = (role.requiredSkills || [])[1] || 'SQL';

  if (difficulty === 'Beginner / Fresher') {
    return {
      technical: [
        {
          question: `In ${primaryLang}, what is the fundamental difference between Object-Oriented Programming (OOP) and Procedural programming? Explain the four pillars of OOP with simple real-world examples.`,
          difficulty: 'Beginner / Fresher',
          topic: 'Programming & OOP Fundamentals',
          expectedPoints: [
            'Encapsulation: Bundling data and methods into a class (e.g. Bank Account class hiding balance)',
            'Inheritance: Subclass deriving attributes and behaviors from a superclass (e.g. ElectricCar extending Car)',
            'Polymorphism: Same method name behaving differently across objects (e.g. draw() for Circle vs Rectangle)',
            'Abstraction: Hiding complex implementation and exposing simple interface (e.g. car steering wheel hiding engine mechanics)'
          ],
          explanation: 'Clear, definition-level clarity is what interviewers look for in freshers. Avoid overcomplicating; use clean, everyday analogies that prove you understand the concepts from first principles.',
          followUp: 'Can an abstract class have constructors in your chosen language?'
        },
        {
          question: `What is the difference between WHERE and HAVING clauses in an introductory SQL query? Provide a simple example.`,
          difficulty: 'Beginner / Fresher',
          topic: 'Introductory SQL & Database Concepts',
          expectedPoints: [
            'WHERE filters rows BEFORE any grouping or aggregate functions are applied',
            'HAVING filters groups AFTER the GROUP BY clause has aggregated results',
            'WHERE cannot be used with aggregate functions like COUNT() or AVG(), whereas HAVING operates on aggregate results'
          ],
          explanation: 'Standard campus and fresher question across IT services and tech companies to verify basic relational database understanding.',
          followUp: 'What happens if you omit the GROUP BY clause and use HAVING?'
        }
      ],
      codingAndAlgorithms: [
        {
          question: `Write a simple program to reverse a string or array in place without using built-in reverse library functions. Explain your step-by-step logic.`,
          difficulty: 'Beginner / Fresher',
          topic: 'Basic Arrays & Strings',
          expectedPoints: [
            'Use two pointers: one starting at index 0 (left) and one at length - 1 (right)',
            'Swap characters at left and right pointers using a temporary variable or swap helper',
            'Increment left pointer and decrement right pointer until left >= right',
            'Time complexity: O(n/2) which is O(n), Space complexity: O(1) auxiliary space'
          ],
          explanation: 'Foundational two-pointer array manipulation test. Freshers are evaluated on clean loop termination, handling empty strings, and off-by-one index prevention.',
          followUp: 'How would you modify this to check whether a given string is a palindrome?'
        },
        {
          question: `Given an array of integers, write an algorithm to find the maximum and minimum elements in a single traversal.`,
          difficulty: 'Beginner / Fresher',
          topic: 'Simple Array Traversal',
          expectedPoints: [
            'Initialize min and max with the first element of the array',
            'Loop from index 1 to n - 1, comparing each element with current min and max',
            'Single pass ensures exactly n - 1 comparisons, achieving O(n) linear time with O(1) space'
          ],
          explanation: 'Tests basic iteration, variable assignment, and handling boundary edge cases like a single-element array.',
          followUp: 'Can we optimize the number of comparisons by comparing elements in pairs?'
        }
      ],
      systemArchitecture: [
        {
          question: `Explain what happens behind the scenes when a user types a website URL (like https://www.${cName.toLowerCase().replace(/[^a-z0-9]/g, '')}.com) into a web browser.`,
          difficulty: 'Beginner / Fresher',
          topic: 'Client-Server & Web Basics',
          expectedPoints: [
            'DNS Resolution: Browser looks up IP address for domain name (browser cache -> OS -> DNS resolver)',
            'TCP Handshake: Establishes reliable connection between browser and server (SYN, SYN-ACK, ACK)',
            'TLS/HTTPS Handshake: Negotiates encryption keys for secure communication',
            'HTTP Request & Response: Browser sends GET request, server processes and returns HTML/CSS/JS',
            'DOM Rendering: Browser parses HTML, builds DOM tree, renders visual layout'
          ],
          explanation: 'Classic entry-level question testing your big-picture conceptual understanding of networking and web fundamentals.',
          followUp: 'What is the purpose of HTTP status code 404 vs 500?'
        }
      ],
      behavioralAndCulture: [
        {
          question: `Walk me through your major college project or coursework capstone as a candidate for ${cName}. What was your specific contribution, and what was the most difficult bug you resolved?`,
          difficulty: 'Beginner / Fresher',
          topic: 'Academic Projects & Self-Reflection',
          expectedPoints: [
            'Clearly explain the problem your project solved in simple terms',
            'Distinguish your individual contribution from what team members built',
            'Detail a specific bug encountered (syntax error, logic flaw, or configuration issue)',
            'Share what you learned from the experience and what you would improve today'
          ],
          explanation: 'Interviewers evaluate honesty, enthusiasm, problem-solving persistence, and clarity of communication for early career talent.',
          followUp: 'Why are you specifically interested in starting your engineering career at ' + cName + '?'
        }
      ],
      practicalScenarios: [
        {
          question: `Suppose you write code that compiles without errors, but at runtime throws a NullPointerException (or undefined error). How do you systematically debug and prevent this error?`,
          difficulty: 'Beginner / Fresher',
          topic: 'Simple Debugging & Defensive Coding',
          expectedPoints: [
            'Examine the stack trace to identify the exact line number where the null reference was dereferenced',
            'Inspect variables and inputs passed to the function to locate where null originated',
            'Apply defensive null checks, Optional types, or default values before accessing object properties',
            'Write a unit test covering the null or empty input case'
          ],
          explanation: 'Tests practical understanding of runtime exceptions versus compile-time errors and defensive coding habits.',
          followUp: 'What is the difference between a compile-time error, runtime exception, and logical bug?'
        }
      ]
    };
  }

  if (difficulty === 'Easy') {
    return {
      technical: [
        {
          question: `Explain how exception handling works in ${primaryLang}. What is the purpose of try, catch, finally, and custom exceptions?`,
          difficulty: 'Easy',
          topic: 'Language Mechanics & Error Handling',
          expectedPoints: [
            'try block contains code that might throw an exception',
            'catch block handles specific exception types gracefully without crashing the application',
            'finally block executes guaranteed cleanup code (e.g. closing database connections or file streams)',
            'Custom exceptions provide domain-specific error context for client consumers'
          ],
          explanation: 'Straightforward practical questions test your ability to write reliable production code that does not crash silently.',
          followUp: 'Will the finally block execute if there is a return statement inside the try block?'
        },
        {
          question: `What are the primary differences between REST API methods GET, POST, PUT, and DELETE? Why is idempotency important?`,
          difficulty: 'Easy',
          topic: 'REST API Standards',
          expectedPoints: [
            'GET: Safe and idempotent retrieval of resources without modifying server state',
            'POST: Creates a new resource; non-idempotent (repeated calls create duplicate resources)',
            'PUT: Replaces an existing resource or creates if absent; idempotent',
            'DELETE: Removes specified resource; idempotent'
          ],
          explanation: 'Foundational API knowledge expected for any junior developer or engineer preparing for interviews at ' + cName + '.',
          followUp: 'What is the difference between PUT and PATCH?'
        }
      ],
      codingAndAlgorithms: [
        {
          question: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Implement the O(n) optimal solution.`,
          difficulty: 'Easy',
          topic: 'Hash Maps & Two-Sum Problem',
          expectedPoints: [
            'Brute force checks every pair in O(n^2) time with two nested loops',
            'Optimal approach uses a Hash Map storing value -> index as we iterate',
            'For each number, compute complement = target - nums[i]',
            'If complement exists in map, return [map.get(complement), i]; otherwise insert nums[i]',
            'Time complexity: O(n) single pass, Space complexity: O(n) for the hash map'
          ],
          explanation: 'The archetypal easy coding question. Demonstrates your ability to trade a small amount of memory to dramatically speed up runtime from quadratic to linear.',
          followUp: 'What would change if the input array was already sorted in ascending order?'
        },
        {
          question: `Given a string containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid (brackets close in correct order).`,
          difficulty: 'Easy',
          topic: 'Stack Data Structure',
          expectedPoints: [
            'Use a Stack to track expected closing brackets',
            'Push opening brackets onto the stack',
            'When encountering a closing bracket, verify that stack is not empty and matches top element',
            'String is valid if stack is completely empty at the end of iteration',
            'Time complexity: O(n), Space complexity: O(n)'
          ],
          explanation: 'Standard stack exercise demonstrating LIFO (Last-In-First-Out) evaluation.',
          followUp: 'How would you handle strings that also contain alphanumeric characters between brackets?'
        }
      ],
      systemArchitecture: [
        {
          question: `Explain the typical 3-tier web architecture (Presentation Tier, Application Logic Tier, Database Tier) used in modern applications at companies like ${cName}.`,
          difficulty: 'Easy',
          topic: 'Application Tier Separation',
          expectedPoints: [
            'Presentation Tier: User interface (React/Angular/Mobile) responsible for rendering and user input',
            'Application Tier: Business logic, validation, authentication, and orchestration (Node.js/Spring/Python API)',
            'Database Tier: Relational (PostgreSQL) or NoSQL (MongoDB) data storage and transactions',
            'Benefits: Decoupling, independent scalability, modular security boundaries'
          ],
          explanation: 'Foundational software architecture question that verifies candidate understands separation of concerns.',
          followUp: 'Why should database queries never be executed directly from the frontend presentation tier?'
        }
      ],
      behavioralAndCulture: [
        {
          question: `Tell me about a time you had to learn a completely new library, framework, or tool on a tight deadline. How did you approach learning it quickly?`,
          difficulty: 'Easy',
          topic: 'Learning Agility & Resourcefulness',
          expectedPoints: [
            'Situation: Context where a new tool was required (e.g. Docker, TypeScript, React)',
            'Action: Broke down learning into official docs, quick proof-of-concept prototype, and targeted practice',
            'Result: Successfully delivered the requirement on time and shared learnings with peers'
          ],
          explanation: 'Demonstrates growth mindset and proactive learning attitude required across ' + cName + ' engineering teams.',
          followUp: 'How do you decide when to seek help versus continuing to debug on your own?'
        }
      ],
      practicalScenarios: [
        {
          question: `A frontend form allows users to enter numbers, but occasionally users paste text with spaces or special characters, causing API 400 Bad Request errors. How do you implement robust client and server validation?`,
          difficulty: 'Easy',
          topic: 'Data Validation & Defensive Coding',
          expectedPoints: [
            'Client-side sanitization: Trim whitespace and regex filter non-numeric characters for instant UX feedback',
            'Server-side validation: Never trust client input; validate schema with tools like Joi/Zod/Pydantic',
            'Return informative error responses with standard JSON payload and status code 422/400'
          ],
          explanation: 'Practical everyday engineering scenario showing attention to detail and defense-in-depth principles.',
          followUp: 'Why is client-side validation alone insufficient for web security?'
        }
      ]
    };
  }

  if (difficulty === 'Intermediate') {
    return {
      technical: [
        {
          question: `Explain how Database Indexing works in relational databases. What is the internal data structure typically used (B-Tree/B+Tree), and when can adding an index hurt performance?`,
          difficulty: 'Intermediate',
          topic: 'Database Internals & Indexing',
          expectedPoints: [
            'Indexes create sorted auxiliary data structures (typically B+ Trees) to enable O(log n) lookups instead of full table scans',
            'B+ Trees store all actual records in leaf nodes linked sequentially for fast range scans',
            'Composite indexes must satisfy the leftmost prefix rule to be utilized effectively',
            'Drawback: Every INSERT, UPDATE, and DELETE must maintain the index tree, degrading write throughput and increasing storage overhead'
          ],
          explanation: 'Intermediate candidates are expected to understand the performance mechanics of indexing, including write penalties.',
          followUp: 'What is a covering index and how does it prevent table heap lookups?'
        },
        {
          question: `How does asynchronous programming work under the hood in your primary language (e.g. Node.js Event Loop or Java Thread Pools)? How do you prevent event loop blocking or thread starvation?`,
          difficulty: 'Intermediate',
          topic: 'Concurrency & Event Architecture',
          expectedPoints: [
            'Event Loop processes non-blocking I/O callbacks across phases (Timers, Poll, Check)',
            'Heavy CPU-bound computations block the single thread; offload to Worker Threads or microservices',
            'In thread-pool architectures (Java/Go), tune core vs max pool sizes and work queue capacities',
            'Implement timeouts and circuit breakers to avoid cascading resource exhaustion'
          ],
          explanation: 'Evaluates practical engineering experience with concurrency and high-throughput server patterns.',
          followUp: 'How do you debug an event loop lag spike in a live production service?'
        }
      ],
      codingAndAlgorithms: [
        {
          question: `Given a string s, find the length of the longest substring without repeating characters using the Sliding Window technique in O(n) time.`,
          difficulty: 'Intermediate',
          topic: 'Sliding Window & Hash Maps',
          expectedPoints: [
            'Maintain two pointers: left and right defining the active sliding window',
            'Use a Hash Map storing character -> last seen index',
            'If s[right] is already in the window, slide left to Math.max(left, map.get(s[right]) + 1)',
            'Update max length at each step: maxLength = Math.max(maxLength, right - left + 1)',
            'Time complexity: O(n) single traversal, Space complexity: O(min(m, n)) for unique characters'
          ],
          explanation: 'Classic intermediate algorithm challenge testing sliding window boundaries and hash map index tracking.',
          followUp: 'How would you solve this if you are allowed at most k character replacements?'
        },
        {
          question: `Given the root of a binary tree, return the level order traversal of its nodes values (i.e. from left to right, level by level) using BFS with a Queue.`,
          difficulty: 'Intermediate',
          topic: 'Breadth-First Search (BFS) & Trees',
          expectedPoints: [
            'Use a Queue to process tree nodes level by level',
            'At each iteration, record queue size to process all nodes of current level in a single batch',
            'Enqueue left and right child nodes for the subsequent level',
            'Time complexity: O(n) visiting each node once, Space complexity: O(w) where w is max tree width'
          ],
          explanation: 'Standard tree traversal interview problem across product and services tech companies.',
          followUp: 'How would you adapt this to print a zigzag (spiral) level order traversal?'
        }
      ],
      systemArchitecture: [
        {
          question: `Design a scalable URL Shortener service (like bit.ly) for ${cName} handling 100 million URL creations per day. Walk through URL generation, database choice, and caching strategy.`,
          difficulty: 'Intermediate',
          topic: 'System Design: URL Shortener',
          expectedPoints: [
            'Base62 encoding (a-z, A-Z, 0-9) yielding 62^7 = ~3.5 trillion unique 7-character short codes',
            'Distributed ID Generation: Pre-allocated range counter or Snowflake ID generator to prevent collision',
            'Database schema: Key-value or Relational table with short_hash (indexed unique) and original_url',
            'Caching tier: Redis cluster caching top 20% active URLs (Pareto 80/20 rule) with LRU eviction',
            'HTTP 301 (Permanent) vs 302 (Found) redirect tradeoffs regarding analytics tracking'
          ],
          explanation: 'The quintessential system design problem for mid-level engineers to demonstrate practical capacity estimation, caching, and database design.',
          followUp: 'How do you prevent malicious users from abusing the URL shortener for spam or phishing?'
        }
      ],
      behavioralAndCulture: [
        {
          question: `Describe a scenario at work where you strongly disagreed with a senior engineer or product manager on an architectural decision. How did you present your case and resolve it?`,
          difficulty: 'Intermediate',
          topic: 'Conflict Resolution & Technical Influence',
          expectedPoints: [
            'Focused on objective data, benchmarks, and user impact rather than personal opinion',
            'Listened actively to understand the counterparty architectural rationale and business constraints',
            'Built a quick proof-of-concept or benchmark to demonstrate tradeoffs transparently',
            'Committed fully to the agreed team decision once finalized (Disagree and Commit)'
          ],
          explanation: 'Evaluates emotional intelligence, data-driven persuasion, and collaborative maturity in engineering teams.',
          followUp: 'What did you learn from the outcome about balancing architectural purity with business velocity?'
        }
      ],
      practicalScenarios: [
        {
          question: `A critical microservice at ${cName} is experiencing intermittent 504 Gateway Timeout errors during morning peak traffic. Walk me through your methodical production triage and remediation protocol.`,
          difficulty: 'Intermediate',
          topic: 'Production Triage & Root Cause Analysis',
          expectedPoints: [
            'Check telemetry dashboards: CPU/memory saturation, connection pool utilization, error rates',
            'Inspect distributed traces (APM) to pinpoint whether downstream DB queries or external APIs are stalling',
            'Mitigation: Scale horizontally, increase DB connection pools, activate circuit breakers and fallback cache',
            'Post-incident: Write blameless post-mortem, tune slow queries with indexes, add automated alerts'
          ],
          explanation: 'Evaluates structured, calm troubleshooting under production pressure rather than erratic guesswork.',
          followUp: 'How would you configure automated circuit breaker thresholds to prevent complete cluster collapse?'
        }
      ]
    };
  }

  // Advanced Mode
  return {
    technical: [
      {
        question: `Explain how the Raft Distributed Consensus algorithm maintains consistent state machine replication across a distributed cluster during network partitions and leader failures.`,
        difficulty: 'Advanced',
        topic: 'Distributed Systems & Consensus',
        expectedPoints: [
          'Leader Election: Randomized election timeouts, RequestVote RPCs, achieving quorum (majority n/2 + 1)',
          'Log Replication: AppendEntries RPCs; leader only commits entries once acknowledged by a cluster majority',
          'Split-Brain Prevention: Isolated minority partitions cannot achieve quorum and cannot commit client writes',
          'Log Compaction & Snapshots: Discarding committed historical logs to conserve memory and disk I/O'
        ],
        explanation: 'Tests deep distributed systems fundamentals expected from Senior and Staff engineers at top-tier companies.',
        followUp: 'How does Paxos differ from Raft in terms of leader leases and implementation complexity?'
      },
      {
        question: `Discuss JVM Garbage Collection internals and tuning. Compare the G1 GC and ZGC collectors regarding stop-the-world pauses, memory footprint, and barrier overheads.`,
        difficulty: 'Advanced',
        topic: 'JVM Internals & Low-Latency Performance',
        expectedPoints: [
          'G1 divides heap into equal regions; performs concurrent marking and incremental evacuation targeting user pause time SLAs',
          'ZGC uses colored pointers and load barriers to perform nearly all GC work concurrently with application threads',
          'ZGC guarantees sub-millisecond pause times regardless of heap size (gigabytes to terabytes)',
          'Tradeoffs: ZGC has slight CPU throughput penalty due to read barrier execution on object dereferences'
        ],
        explanation: 'Evaluates high-scale backend performance engineering expertise and runtime internals.',
        followUp: 'What causes generational promotion failures and how do you diagnose them from GC logs?'
      }
    ],
    codingAndAlgorithms: [
      {
        question: `Given a directed graph, write an algorithm to find the shortest path from a source vertex to all other vertices when edge weights can be non-negative (Dijkstra) and analyze its time complexity with a Min-Heap.`,
        difficulty: 'Advanced',
        topic: 'Graph Theory & Dijkstra Algorithm',
        expectedPoints: [
          'Maintain a dist[] array initialized to infinity, with dist[source] = 0',
          'Use a Priority Queue (Min-Heap) storing pairs of (distance, vertex)',
          'Greedily extract vertex u with minimum distance; relax all outgoing edges (u, v)',
          'If dist[u] + weight(u, v) < dist[v], update dist[v] and push (dist[v], v) into min-heap',
          'Time complexity: O((V + E) log V) with binary min-heap; Space complexity: O(V + E)'
        ],
        explanation: 'Demonstrates algorithmic mastery of greedy graph traversal, priority queue mechanics, and time complexity bounds.',
        followUp: 'Why does Dijkstra algorithm fail on graphs with negative edge weights, and what algorithm should be used instead?'
      },
      {
        question: `Implement a Thread-Safe In-Memory LRU Cache with sub-millisecond O(1) get and put operations that supports high concurrent read and write throughput without global locking bottlenecks.`,
        difficulty: 'Advanced',
        topic: 'High-Concurrency Systems & Data Structures',
        expectedPoints: [
          'Doubly Linked List tracking access order (most recently used at head, least recently at tail)',
          'ConcurrentHashMap storing key -> Node pointers for O(1) lookup',
          'Avoid coarse-grained synchronized locks; use striped locks or ReadWriteLock to allow parallel reads',
          'Decouple cache eviction or use lock-free ring buffers (like Caffeine cache) to buffer read accesses asynchronously'
        ],
        explanation: 'Tests advanced data structure design combined with multi-threaded synchronization and modern concurrent architectures.',
        followUp: 'How does the Window TinyLFU admission policy improve upon traditional LRU hit ratios?'
      }
    ],
    systemArchitecture: [
      {
        question: `Architect a global, multi-region distributed payment processing engine for ${cName} processing 50,000 transactions per second with strict zero double-spending guarantees, sub-50ms latency, and 99.999% availability.`,
        difficulty: 'Advanced',
        topic: 'Distributed Architecture: High-Scale Payments',
        expectedPoints: [
          'Distributed Idempotency: Idempotency keys stored in distributed cache (Redis cluster with Redlock) before processing',
          'Distributed Transaction Pattern: Saga pattern with choreographing message brokers (Kafka) rather than blocking 2PC',
          'Double-Entry Accounting Ledger: Immutable append-only transaction logs with cryptographic checksum verification',
          'Multi-Region Active-Active: Partitioning by user account/region to ensure local read/write consensus without cross-continent latency',
          'Disaster Recovery: Automated leader failover, dead-letter queue replaying, and asynchronous ledger reconciliation'
        ],
        explanation: 'Tests senior-level ability to design mission-critical, zero-data-loss distributed financial systems.',
        followUp: 'How do you handle split-brain network isolation between your US and European cloud regions without halting payments?'
      }
    ],
    behavioralAndCulture: [
      {
        question: `Describe a pivotal technical initiative where you had to lead an engineering organization through architectural ambiguity, push back on executive timelines to prevent catastrophic technical debt, and deliver measurable business ROI.`,
        difficulty: 'Advanced',
        topic: 'Executive Technical Leadership & Strategic Impact',
        expectedPoints: [
          'Framed technical debt in concrete business risk metrics (downtime risk, customer churn, operational cost)',
          'Proposed an incremental, iterative migration pathway (Strangler Fig pattern) rather than a high-risk big-bang rewrite',
          'Aligned product leaders and executive stakeholders through transparent roadmap milestones',
          'Delivered zero-downtime migration with quantifiable improvements in developer velocity and system availability'
        ],
        explanation: 'Demonstrates executive presence, business acumen, and organizational leadership expected at Senior/Staff level at ' + cName + '.',
        followUp: 'What would you do differently if you were to lead that architectural transformation today?'
      }
    ],
    practicalScenarios: [
      {
        question: `During Black Friday peak traffic at ${cName}, your primary transactional database cluster hits 100% CPU, connection pool exhaustion cascades across microservices, and response latency spikes by 500%. What is your automated and manual emergency containment strategy?`,
        difficulty: 'Advanced',
        topic: 'Critical Outage Containment & Cascading Failure Mitigation',
        expectedPoints: [
          'Immediate Shedding: Activate adaptive rate limiting (Token Bucket) and load shedding to reject non-essential requests gracefully',
          'Degradation of Non-Critical Services: Turn off recommendations, review fetching, and background analytics via feature flags',
          'Read-Write Isolation: Redirect all read traffic strictly to read-replicas; apply aggressive query cache headers',
          'Connection Pool Quarantine: Scale down idle connections, restart stalled worker pods in staggered batches',
          'Post-mortem: Implement database sharding, asynchronous queues for write-buffering, and read-after-write consistency tokens'
        ],
        explanation: 'Evaluates production crisis command, defensive systems architecture, and mitigating cascading collapse.',
        followUp: 'How do you prevent a cache stampede (thundering herd) when rebuilding expired cache entries during peak traffic?'
      }
    ]
  };
}

/**
 * Builds the complete Tailored Preparation Workspace for a given Company + Role + Difficulty
 */
async function getPrepWorkspace({ companyIdentifier, roleIdentifier, difficulty = 'Beginner / Fresher', userId = null, candidateSkillsOverride = null }) {
  const normalizedDifficulty = normalizeDifficultyMode(difficulty);

  // 1. Resolve Company
  const compRegex = new RegExp(`^${companyIdentifier.trim()}$`, 'i');
  let company = await Company.findOne({
    $or: [{ slug: companyIdentifier.toLowerCase().trim() }, { name: compRegex }]
  }).lean();

  if (!company) {
    // Try partial match
    company = await Company.findOne({
      name: new RegExp(companyIdentifier.trim(), 'i')
    }).lean();
  }

  if (!company) {
    company = {
      name: companyIdentifier,
      slug: companyIdentifier.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      industry: 'Technology & Software',
      hiringCategory: 'Product Technology',
      companySize: 'Enterprise',
      headquarters: 'Global',
      website: '',
      careersUrl: '',
      majorProducts: ['Enterprise Tech Solutions', 'Cloud Services'],
      techAreas: ['Full Stack', 'Cloud & DevOps', 'Distributed Systems'],
      interviewStages: [
        { roundNumber: 1, roundName: 'Aptitude & Technical Online Assessment', roundType: 'OA', duration: '90 mins', description: 'Core CS fundamentals, coding logic, and analytical problem solving.' },
        { roundNumber: 2, roundName: 'Technical Coding Round', roundType: 'Technical', duration: '45-60 mins', description: 'Hands-on problem solving, clean code, and data structures.' },
        { roundNumber: 3, roundName: 'System & Architecture Review', roundType: 'Technical', duration: '45-60 mins', description: 'Practical architecture, API design, and project deep dive.' },
        { roundNumber: 4, roundName: 'Managerial & Cultural Fit', roundType: 'Behavioral/HR', duration: '30 mins', description: 'Team collaboration, values, and situational judgment.' }
      ],
      officialResources: [],
      reportedTopics: ['Data Structures', 'OOP Principles', 'System Architecture', 'Behavioral STAR'],
      verificationStatus: 'Verified',
      sources: ['Aggregated CareerCompass Interview Intelligence']
    };
  }

  // 2. Resolve Role with smart aliases
  const cleanRole = roleIdentifier.trim();
  const aliasMap = {
    'software development engineer': 'Software Development Engineer (SDE)',
    'sde': 'Software Development Engineer (SDE)',
    'ai / ml engineer': 'AI / ML Engineer',
    'ai/ml engineer': 'AI / ML Engineer',
    'qa / automation engineer': 'QA / Automation Engineer',
    'qa/automation engineer': 'QA / Automation Engineer',
    'data analyst': 'Data Analyst'
  };

  const escapeRegex = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const targetRoleTitle = aliasMap[cleanRole.toLowerCase()] || cleanRole;
  const roleRegex = new RegExp(`^${escapeRegex(targetRoleTitle)}$`, 'i');

  let role = await JobRole.findOne({
    $or: [{ slug: targetRoleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-') }, { title: roleRegex }]
  }).lean();

  if (!role) {
    role = await JobRole.findOne({
      title: new RegExp(escapeRegex(targetRoleTitle), 'i')
    }).lean();
  }

  if (!role) {
    // Try synonym matching: Engineer <-> Developer
    const synonymTitle = targetRoleTitle.toLowerCase().includes('engineer')
      ? targetRoleTitle.replace(/engineer/gi, 'Developer')
      : targetRoleTitle.replace(/developer/gi, 'Engineer');
    role = await JobRole.findOne({
      $or: [
        { title: new RegExp(`^${escapeRegex(synonymTitle.trim())}$`, 'i') },
        { title: new RegExp(escapeRegex(synonymTitle.trim()), 'i') }
      ]
    }).lean();
  }

  if (!role) {
    // Try core keyword matching (e.g., "Frontend", "Backend", "Data", "Cloud")
    const coreWords = targetRoleTitle
      .toLowerCase()
      .split(/[\s-]+/)
      .filter(w => !['engineer', 'developer', 'specialist', 'lead', 'senior', 'junior'].includes(w));
    if (coreWords.length > 0) {
      const pattern = coreWords.join('.*');
      role = await JobRole.findOne({
        title: new RegExp(pattern, 'i')
      }).lean();
    }
  }

  if (!role) {
    role = await JobRole.findOne().lean();
  }

  // 3. Resolve Candidate Skills
  let candidateSkills = [];
  if (Array.isArray(candidateSkillsOverride) && candidateSkillsOverride.length > 0) {
    candidateSkills = candidateSkillsOverride;
  } else if (userId) {
    const [profile, activeResume] = await Promise.all([
      Profile.findOne({ user: userId }).lean(),
      Resume.findOne({ user: userId, isActive: true }).lean()
    ]);

    if (profile?.skills && Array.isArray(profile.skills)) {
      candidateSkills.push(...profile.skills.map(s => (typeof s === 'string' ? s : s.name)));
    }
    if (activeResume?.skills && Array.isArray(activeResume.skills)) {
      candidateSkills.push(...activeResume.skills);
    }
    candidateSkills = Array.from(new Set(candidateSkills.filter(Boolean)));
  }

  // 4. Compute Skill Gap Analysis
  const skillAnalysis = analyzeSkillGaps(role, candidateSkills, normalizedDifficulty);

  // 5. Load User Progress (if authenticated)
  let userProgress = null;
  if (userId) {
    userProgress = await PrepProgress.findOne({
      user: userId,
      company: company.name,
      role: role.title
    }).lean();

    if (!userProgress) {
      userProgress = await PrepProgress.create({
        user: userId,
        company: company.name,
        role: role.title,
        readinessScore: skillAnalysis.readinessScore,
        checkedSkills: skillAnalysis.matchedSkills,
        completedTopics: [],
        completedQuestions: [],
        personalNotes: ''
      });
      userProgress = userProgress.toJSON();
    }
  }

  // Dynamic adjusted score based on checked skills
  const checkedSet = new Set((userProgress?.checkedSkills || []).map(s => s.toLowerCase()));
  const allTargetSkills = [...new Set([...(role.requiredSkills || []), ...(role.toolsAndTechnologies || [])])];
  const userCheckedCount = allTargetSkills.filter(s => checkedSet.has(s.toLowerCase())).length;
  const progressRatio = allTargetSkills.length > 0 ? (userCheckedCount / allTargetSkills.length) : 0;
  const dynamicScore = Math.min(98, Math.max(skillAnalysis.readinessScore, Math.round(20 + progressRatio * 75)));

  // 6. Tailor Company-Specific Preparation Roadmap adapted to Difficulty
  const companyInterviewStages = company.interviewStages || [];
  const customizedRoadmap = (role.preparationRoadmap || []).map((phaseItem, index) => {
    if (index === 0) {
      return {
        phase: `Phase 1: ${normalizedDifficulty} Fundamentals & Core Syntax`,
        duration: phaseItem.duration || 'Weeks 1-2',
        topics: [
          ...phaseItem.topics.slice(0, 3),
          normalizedDifficulty === 'Beginner / Fresher' ? 'Core Language Syntax & Clean Variable Naming' : 'Language Internals & Execution Model'
        ],
        milestones: [
          ...phaseItem.milestones.slice(0, 2),
          `Pass 10 ${normalizedDifficulty} practice questions on CareerCompass AI`
        ]
      };
    }
    if (index === 2) {
      const stagesSummary = companyInterviewStages.map(st => `${st.stageName}: ${st.description}`).slice(0, 4);
      return {
        phase: `Phase 3: ${company.name} Tailored Simulation (${normalizedDifficulty})`,
        duration: phaseItem.duration || 'Weeks 5-6',
        topics: [
          ...phaseItem.topics,
          `${company.name} Interview Formats & Specific Round Types`,
          ...(company.reportedTopics ? company.reportedTopics.slice(0, 3) : [])
        ],
        milestones: [
          ...phaseItem.milestones,
          `Complete mock rounds for ${company.name} stages at ${normalizedDifficulty} level`,
          `Review ${company.name} core products (${(company.majorProducts || []).slice(0, 2).join(', ')})`
        ],
        companyRounds: stagesSummary
      };
    }
    return phaseItem;
  });

  // 7. Generate Difficulty-Specific Question Bank
  const questionsByCategory = generateDifficultySpecificQuestions(company, role, normalizedDifficulty);

  // 8. Preparation Overview Guidance
  const overview = {
    targetCompany: company.name,
    targetRole: role.title,
    difficulty: normalizedDifficulty,
    isFresherFriendly: ['Beginner / Fresher', 'Easy'].includes(normalizedDifficulty),
    difficultyDescription: normalizedDifficulty === 'Beginner / Fresher'
      ? 'Focuses on fundamental definitions, core language syntax, basic OOP pillars, introductory SQL, and simple arrays & strings with clean explanations.'
      : normalizedDifficulty === 'Easy'
        ? 'Focuses on straightforward practical coding, common data structures (two-sum, valid parentheses), simple debugging, and foundational role concepts.'
        : normalizedDifficulty === 'Intermediate'
          ? 'Focuses on moderate algorithms (sliding window, BFS trees), database query optimization, RESTful API design, and component architecture.'
          : 'Focuses on complex DSA (graphs, dynamic programming), distributed system design (consensus, saga), and high-throughput performance tradeoffs.',
    keyFocusAreas: [
      normalizedDifficulty === 'Beginner / Fresher' ? 'Core Syntax & OOP Definitions' : 'Algorithmic Optimization',
      company.name + ' Verified Interview Stages',
      (role.requiredSkills || []).slice(0, 4).join(', ')
    ]
  };

  return {
    success: true,
    overview,
    difficulty: normalizedDifficulty,
    isFresherFriendly: overview.isFresherFriendly,
    company: {
      id: company._id ? company._id.toString() : undefined,
      name: company.name,
      slug: company.slug,
      industry: company.industry,
      hiringCategory: company.hiringCategory,
      size: company.size || company.companySize || 'Enterprise',
      headquarters: company.headquarters,
      website: company.website,
      careersUrl: company.careersUrl,
      majorProducts: company.majorProducts || [],
      techAreas: company.techAreas || [],
      interviewStages: company.interviewStages || [],
      officialResources: company.officialResources || [],
      reportedTopics: company.reportedTopics || [],
      verificationStatus: company.verificationStatus || 'Verified',
      sources: company.sources || []
    },
    role: {
      id: role._id ? role._id.toString() : undefined,
      title: role.title,
      slug: role.slug,
      jobFamily: role.jobFamily,
      overview: role.overview,
      responsibilities: role.responsibilities || [],
      requiredSkills: role.requiredSkills || [],
      preferredSkills: role.preferredSkills || [],
      coreFundamentals: role.coreFundamentals || [],
      toolsAndTechnologies: role.toolsAndTechnologies || [],
      competencyLevels: role.competencyLevels || {},
      assessmentCategories: role.assessmentCategories || [],
      commonInterviewTopics: role.commonInterviewTopics || [],
      codingPracticeAreas: role.codingPracticeAreas || [],
      practicalProjects: role.practicalProjects || [],
      relatedRoles: role.relatedRoles || [],
      transferableSkills: role.transferableSkills || []
    },
    skillGapAnalysis: {
      ...skillAnalysis,
      dynamicScore
    },
    roadmap: customizedRoadmap,
    questionBank: questionsByCategory,
    userProgress: userProgress ? {
      checkedSkills: userProgress.checkedSkills || [],
      completedTopics: userProgress.completedTopics || [],
      completedQuestions: userProgress.completedQuestions || [],
      personalNotes: userProgress.personalNotes || '',
      targetDate: userProgress.targetDate,
      readinessScore: dynamicScore,
      lastAccessedAt: userProgress.lastAccessedAt
    } : null
  };
}

/**
 * Saves or updates user progress for a specific company + role
 */
async function saveUserProgress(userId, { company, role, checkedSkills, completedTopics, completedQuestions, personalNotes, targetDate }) {
  if (!userId) throw new Error('Authentication required to save progress');
  if (!company || !role) throw new Error('Company and Role are required');

  const updateFields = {
    lastAccessedAt: new Date()
  };

  if (Array.isArray(checkedSkills)) updateFields.checkedSkills = checkedSkills;
  if (Array.isArray(completedTopics)) updateFields.completedTopics = completedTopics;
  if (Array.isArray(completedQuestions)) updateFields.completedQuestions = completedQuestions;
  if (typeof personalNotes === 'string') updateFields.personalNotes = personalNotes;
  if (targetDate !== undefined) updateFields.targetDate = targetDate;

  // Calculate dynamic readiness score based on checked skills
  const jobRole = await JobRole.findOne({
    $or: [{ title: new RegExp(`^${role.trim()}$`, 'i') }, { slug: role.toLowerCase().trim() }]
  }).lean();

  if (jobRole && Array.isArray(checkedSkills)) {
    const totalRequired = (jobRole.requiredSkills || []).length;
    const checkedRequired = (jobRole.requiredSkills || []).filter(s =>
      checkedSkills.some(cs => cs.toLowerCase() === s.toLowerCase())
    ).length;
    const ratio = totalRequired > 0 ? (checkedRequired / totalRequired) : 0.5;
    updateFields.readinessScore = Math.min(98, Math.max(25, Math.round(20 + ratio * 75)));
  }

  const progress = await PrepProgress.findOneAndUpdate(
    { user: userId, company: company.trim(), role: role.trim() },
    { $set: updateFields },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );

  return progress;
}

/**
 * Dynamic Question Generator with AI + Deduplication respecting selected difficulty mode
 */
async function generateDynamicQuestions({ companyName, roleTitle, category = 'Technical', difficulty = 'Beginner / Fresher', count = 3, existingQuestions = [] }) {
  const normalizedDiff = normalizeDifficultyMode(difficulty);
  const safeCount = Math.min(5, Math.max(1, count));
  const existingTexts = existingQuestions.map(q => (typeof q === 'string' ? q : q.question || ''));

  const prompt = `You are an Engineering Hiring Lead at ${companyName} conducting an interview for a ${roleTitle} position.
Generate ${safeCount} FRESH, realistic, non-repeating ${category} interview questions tailored specifically for this role at ${companyName}.

TARGET DIFFICULTY LEVEL: "${normalizedDiff}"
DIFFICULTY REQUIREMENTS:
- If "Beginner / Fresher": Focus on fundamental definitions, basic programming, OOP concepts, introductory SQL, simple arrays/strings, and short understandable explanations.
- If "Easy": Focus on basic coding exercises, straightforward practical questions, simple debugging, and foundational role preparation.
- If "Intermediate": Focus on moderate algorithms, practical implementation, database queries, and role-specific technical scenarios.
- If "Advanced": Focus on complex DSA, distributed system design, performance optimization, and architectural tradeoffs.

AVOID these recently asked or existing questions:
${existingTexts.slice(0, 10).map((t, i) => `${i + 1}. ${t}`).join('\n')}

For each question, provide:
1. "question": The exact interview question prompt.
2. "difficulty": "${normalizedDiff}"
3. "topic": Specific technical domain or capability tested.
4. "expectedPoints": Array of 3-4 key technical bullet points a strong candidate must cover.
5. "explanation": Clear, high-level summary of what distinguishes a great answer.
6. "followUp": A relevant follow-up question the interviewer should ask.

Output STRICT JSON only:
[
  {
    "question": "string",
    "difficulty": "${normalizedDiff}",
    "topic": "string",
    "expectedPoints": ["point 1", "point 2", "point 3"],
    "explanation": "string",
    "followUp": "string"
  }
]`;

  try {
    const aiRaw = await aiService.generateAIResponse(prompt);
    let parsed = aiService.safeParseJSON(aiRaw);

    if (Array.isArray(parsed) && parsed.length > 0) {
      const filtered = parsed.filter(q => {
        if (!q.question || q.question.trim().length < 15) return false;
        const isDuplicate = existingTexts.some(ex => tokenSimilarity(ex, q.question) > 0.65);
        return !isDuplicate;
      });

      if (filtered.length > 0) {
        return filtered.map(q => ({
          question: q.question.trim(),
          difficulty: q.difficulty || normalizedDiff,
          topic: q.topic || category,
          expectedPoints: Array.isArray(q.expectedPoints) ? q.expectedPoints : ['Core conceptual accuracy', 'Performance tradeoffs', 'Practical implementation considerations'],
          explanation: q.explanation || 'Demonstrates strong understanding tailored to ' + normalizedDiff + ' expectations.',
          followUp: q.followUp || 'How would you test this implementation?'
        }));
      }
    }
  } catch (err) {
    console.warn('AI question generation fallback triggered:', err.message);
  }

  // High-fidelity fallback question synthesizer tailored to role, company, and difficulty
  if (normalizedDiff === 'Beginner / Fresher') {
    return [
      {
        question: `For an entry-level ${roleTitle} role at ${companyName}, explain what a function parameter is and how passing by value differs from passing by reference.`,
        difficulty: normalizedDiff,
        topic: 'Programming Core Fundamentals',
        expectedPoints: [
          'Pass by value passes a copy of the actual data value to the function',
          'Pass by reference passes the memory address/pointer to the original data',
          'Modifications inside pass by reference affect the original caller variable, whereas pass by value does not',
          'Understanding stack vs heap memory allocation'
        ],
        explanation: 'Tests basic understanding of computer memory, scope, and function execution for freshers.',
        followUp: 'How does your primary programming language handle object and array arguments?'
      },
      {
        question: `In SQL, what is the difference between an INNER JOIN and a LEFT JOIN? Give a simple scenario where you must use a LEFT JOIN.`,
        difficulty: normalizedDiff,
        topic: 'Introductory Relational Queries',
        expectedPoints: [
          'INNER JOIN returns only rows where there is a match in both tables',
          'LEFT JOIN returns all rows from the left table and matched rows from the right table, filling with NULL if no match exists',
          'Scenario: Finding customers who have not placed any orders'
        ],
        explanation: 'Essential relational database concept tested in campus and entry-level assessments.',
        followUp: 'How do you check for NULL values in SQL (IS NULL vs = NULL)?'
      }
    ].slice(0, safeCount);
  }

  if (normalizedDiff === 'Easy') {
    return [
      {
        question: `As an associate ${roleTitle} at ${companyName}, how would you implement an automated check to verify if a given array is sorted in ascending order?`,
        difficulty: normalizedDiff,
        topic: 'Array Fundamentals & Validation',
        expectedPoints: [
          'Iterate through the array from index 0 to length - 2',
          'Compare each element arr[i] with the next element arr[i + 1]',
          'If any arr[i] > arr[i + 1], immediately return false',
          'If the loop completes without violations, return true (Time: O(n), Space: O(1))'
        ],
        explanation: 'Straightforward practical coding problem testing clean loop bounds and early termination.',
        followUp: 'How would you handle arrays with duplicate values?'
      },
      {
        question: `Explain how you would write a unit test for a simple calculator module at ${companyName}. What test cases would you include for division?`,
        difficulty: normalizedDiff,
        topic: 'Basic Testing & Edge Cases',
        expectedPoints: [
          'Normal division: e.g. 10 / 2 = 5',
          'Division with negative numbers and fractions',
          'Edge case: Division by zero throwing an ArithmeticException or returning undefined/error',
          'Using test assertions like assertEquals or expect()'
        ],
        explanation: 'Evaluates basic testing mindset and awareness of edge cases.',
        followUp: 'Why is testing edge cases equally as important as testing happy paths?'
      }
    ].slice(0, safeCount);
  }

  if (normalizedDiff === 'Intermediate') {
    return [
      {
        question: `In building microservices at ${companyName}, how would a ${roleTitle} design an idempotent POST endpoint to prevent double-charging or duplicate submissions during network retries?`,
        difficulty: normalizedDiff,
        topic: 'API Design & Idempotency',
        expectedPoints: [
          'Client generates a unique Idempotency-Key UUID header with each request',
          'Server checks distributed cache (Redis) for existing key with setNX atomic lock',
          'If key exists and is processed, return cached response immediately without re-executing',
          'Store result with TTL (e.g. 24 hours) to avoid memory leaks'
        ],
        explanation: 'Demonstrates understanding of distributed network failures and API robustness.',
        followUp: 'What happens if a second identical request arrives while the first is still processing?'
      },
      {
        question: `How would you profile and optimize an API endpoint whose response time increased from 80ms to 950ms after a database migration?`,
        difficulty: normalizedDiff,
        topic: 'Performance Tuning & Query Diagnostics',
        expectedPoints: [
          'Run EXPLAIN ANALYZE on slow SQL queries to detect missing indexes or sequential scans',
          'Verify connection pool sizing and database CPU utilization',
          'Introduce Redis caching for read-heavy static datasets',
          'Eliminate N+1 query loops using batch joins or eager loading'
        ],
        explanation: 'Tests methodical performance diagnosis and database optimization.',
        followUp: 'What metrics would you monitor in production to detect slow queries proactively?'
      }
    ].slice(0, safeCount);
  }

  // Advanced Fallback
  return [
    {
      question: `In the context of ${companyName}'s high-throughput architecture, how would a ${roleTitle} design a distributed rate limiter that scales across 100 API gateway nodes with sub-5ms latency and zero central Redis bottlenecks?`,
      difficulty: normalizedDiff,
      topic: 'Distributed Systems & High-Scale Rate Limiting',
      expectedPoints: [
        'Sliding Window Counter algorithm using local in-memory token buckets with periodic asynchronous sync',
        'Redis Cluster with Lua scripts to achieve atomic multi-key counter updates',
        'Consistent hashing to route user requests to consistent rate-limiting nodes',
        'Graceful degradation to local in-memory limits if distributed cache cluster is unreachable'
      ],
      explanation: 'Evaluates senior-level tradeoffs between global counter precision and network latency SLAs.',
      followUp: 'How would you differentiate rate limits between free tier, premium tier, and internal service-to-service calls?'
    },
    {
      question: `How would you architect a zero-downtime database schema migration on a table with 200 million rows receiving 5,000 writes per second at ${companyName}?`,
      difficulty: normalizedDiff,
      topic: 'Zero-Downtime Database Architecture',
      expectedPoints: [
        'Expand and Contract pattern (Parallel Run): add new nullable column or shadow table',
        'Dual-writing from application code to both old and new schema',
        'Backfill historical records asynchronously in small batches (e.g. 1,000 rows with sleep intervals)',
        'Switch reads to new schema once backfill completes, then deprecate and drop old column'
      ],
      explanation: 'Tests mastery of mission-critical database operations without taking table locks or downtime.',
      followUp: 'What rollback strategy would you prepare if the new schema reveals performance regressions?'
    }
  ].slice(0, safeCount);
}

module.exports = {
  getCompanies,
  getRoles,
  getPrepWorkspace,
  saveUserProgress,
  generateDynamicQuestions,
  analyzeSkillGaps,
  normalizeDifficultyMode
};
