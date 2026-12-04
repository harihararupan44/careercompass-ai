import fs from 'fs';

const basePeople = [
  {
    id: 'person-1',
    name: 'Arun Kumar',
    role: 'Software Development Engineer',
    company: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=80&auto=format&fit=crop&q=80',
    college: 'Sri Krishna College of Technology',
    degree: 'B.Tech in Information Technology',
    gradYear: '2020 - 2024',
    cgpa: '8.86 / 10 CGPA',
    location: 'Bangalore, India',
    skills: ['Java', 'DSA', 'SQL', 'AWS', 'Spring Boot', 'System Design', 'Redis', 'Docker'],
    skillsByCategory: {
      languages: ['Java', 'C++', 'SQL', 'JavaScript'],
      frameworks: ['Spring Boot', 'Hibernate', 'React', 'REST APIs'],
      cloudAndDevOps: ['AWS (EC2, S3, DynamoDB, Lambda)', 'Docker', 'Git', 'Linux'],
      fundamentals: ['Data Structures & Algorithms', 'System Design (LLD/HLD)', 'DBMS', 'Operating Systems', 'Object-Oriented Programming']
    },
    bio: 'Software engineer at Amazon. Cracked Amazon SDE-1 off-campus in 2024. Mentored 24+ students on DSA roadmaps and Amazon Leadership Principles.',
    about: 'I am a Software Development Engineer at Amazon Bangalore, working on scalable e-commerce merchant settlement platforms that process millions of transactions every day. My journey started at Sri Krishna College of Technology, where I transitioned from struggling with basic arrays to solving 500+ LeetCode problems and mastering object-oriented design.\n\nI am deeply passionate about helping college students and tier-2/tier-3 graduates navigate the off-campus placement landscape. I specialize in breaking down complex DSA patterns (Dynamic Programming, Graphs, Trees), low-level system design, and the STAR framework for behavioral interviews.',
    experienceLevel: '1-2 Years',
    experienceYears: 2,
    availableForGuidance: true,
    guidanceCount: 24,
    guidanceTopics: [
      'Amazon SDE-1 Off-Campus Preparation Roadmap',
      'DSA Problem Solving & Pattern Recognition',
      'Low-Level System Design (LLD) & OOP',
      'Amazon Leadership Principles & Behavioral Rounds',
      'Resume Review & Keyword ATS Optimization'
    ],
    mentorshipStats: {
      responseRate: '100%',
      avgResponseTime: '< 24 hours',
      studentsGuided: 24,
      rating: 4.9
    },
    addedDate: '2026-08-15',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=250&auto=format&fit=crop&q=80',
    socials: {
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    education: [
      {
        institution: 'Sri Krishna College of Technology',
        degree: 'B.Tech in Information Technology',
        duration: '2020 - 2024',
        cgpa: '8.86 / 10 CGPA',
        honors: 'Department Top 5%, Lead of Competitive Programming Club',
        coursework: ['Data Structures & Algorithms', 'Database Management Systems', 'Computer Networks', 'Operating Systems', 'Cloud Computing']
      }
    ],
    certifications: [
      {
        name: 'AWS Certified Solutions Architect – Associate',
        issuer: 'Amazon Web Services (AWS)',
        issueDate: 'Jan 2024',
        credentialId: 'AWS-PSA-8492014',
        verificationUrl: 'https://aws.amazon.com/verification'
      },
      {
        name: 'Oracle Certified Professional: Java SE 11 Developer',
        issuer: 'Oracle',
        issueDate: 'Aug 2023',
        credentialId: 'OCP-JAVA-592810',
        verificationUrl: 'https://oracle.com/certview'
      }
    ],
    projects: [
      {
        title: 'Distributed Cloud Storage Engine',
        description: 'Engineered a high-concurrency object storage engine simulating Amazon S3 with chunk-level deduplication, multi-part uploads, and automatic failover.',
        highlights: [
          'Handled 4,200 requests/sec with sub-15ms p99 latency using non-blocking I/O and connection pooling.',
          'Implemented SHA-256 content addressing to eliminate 40% redundant chunk storage.'
        ],
        techStack: ['Java', 'Spring Boot', 'Redis', 'PostgreSQL', 'Docker', 'AWS S3'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-storage-engine.io'
      },
      {
        title: 'Real-Time Collaborative Code Editor',
        description: 'Built a web-based collaborative code editor featuring syntax highlighting for 12 languages, WebSockets-based OT (Operational Transformation), and Dockerized code execution sandboxes.',
        highlights: [
          'Supported 50+ concurrent users per room with sub-50ms synchronized delta broadcast.',
          'Integrated isolated Docker containers for safe execution of Python, Java, and C++ code snippets.'
        ],
        techStack: ['React', 'TypeScript', 'Node.js', 'Socket.io', 'Docker', 'Tailwind CSS'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-collabcode.io'
      }
    ],
    careerJourney: [
      {
        stage: 'College & Fundamentals',
        duration: '2020 - 2023',
        title: 'Building Strong CS Fundamentals',
        description: 'Focused on core data structures, OOP concepts in Java/C++, and built 3 full-stack academic projects.',
        status: 'completed',
        keyAchievement: 'Maintained 8.86 CGPA and solved 250+ DSA problems.'
      },
      {
        stage: 'Preparation Phase',
        duration: 'Jul 2023 - Dec 2023',
        title: 'Targeted Problem Solving & Mock Rounds',
        description: 'Dedicated 4-5 hours daily covering Striver SDE sheet, NeetCode 150, and participating in weekly LeetCode contests.',
        status: 'completed',
        keyAchievement: 'Solved 500+ LeetCode problems (Guardian badge) & 15 peer mock interviews.'
      },
      {
        stage: 'Assessment / OA',
        duration: 'Jan 2024',
        title: 'Amazon Off-Campus Online Assessment',
        description: 'Cleared HackerRank online assessment consisting of 2 coding problems (Graph BFS & Dynamic Programming) and Amazon Work Simulation.',
        status: 'completed',
        keyAchievement: 'Passed 100% test cases within 65 minutes.'
      },
      {
        stage: 'Technical Interviews',
        duration: 'Feb 2024',
        title: '3 Virtual Onsite Technical Rounds',
        description: 'Faced in-depth live coding on Trees, Binary Search on Answer, LRU Cache Low-Level Design, and concurrency in Java.',
        status: 'completed',
        keyAchievement: 'Optimal time/space complexities provided with clean modular code.'
      },
      {
        stage: 'Bar Raiser & HR',
        duration: 'Mar 2024',
        title: 'Amazon Bar Raiser Interview',
        description: 'Rigorous behavioral evaluation around Amazon Leadership Principles paired with architectural problem solving.',
        status: 'completed',
        keyAchievement: 'Structured responses using STAR method with real project metrics.'
      },
      {
        stage: 'Offer Received',
        duration: 'Apr 2024',
        title: 'Offer Letter Released & Accepted',
        description: 'Secured full-time SDE-1 offer for Bangalore office.',
        status: 'completed',
        keyAchievement: 'Achieved target SDE role before graduation.'
      },
      {
        stage: 'Current Role',
        duration: 'May 2024 - Present',
        title: 'Software Development Engineer @ Amazon',
        description: 'Building microservices handling millions of transactions, optimizing latency, and mentoring junior college students.',
        status: 'current',
        keyAchievement: 'Delivered high-impact merchant settlement pipeline.'
      }
    ],
    placementJourney: {
      targetCompany: 'Amazon',
      targetRole: 'Software Development Engineer (SDE-1)',
      preparationTime: '6 Months',
      selectionRounds: [
        {
          roundNumber: 1,
          title: 'Online Assessment (OA)',
          duration: '90 Minutes',
          type: 'Coding + Work Simulation',
          details: '2 DSA problems (Medium-Hard Graph & Dynamic Programming) + 15 Work Style assessment questions evaluating customer-centric prioritization.',
          keyTips: 'Focus on corner cases and test coverage. Write clean variable names even in OA.'
        },
        {
          roundNumber: 2,
          title: 'Technical Round 1: DSA & Problem Solving',
          duration: '60 Minutes',
          type: 'Live Coding Interview',
          details: 'Tree serialization/deserialization and sliding window with priority queue. Deep dive into time and space complexities.',
          keyTips: 'Think out loud and clarify problem constraints before writing code.'
        },
        {
          roundNumber: 3,
          title: 'Technical Round 2: LLD & Core CS Fundamentals',
          duration: '60 Minutes',
          type: 'System & Code Design',
          details: 'Design an in-memory Pub-Sub message broker with topic filtering. Questions on OS deadlock handling, thread safety, and SQL indexing.',
          keyTips: 'Use SOLID principles and state patterns for clean class hierarchy.'
        },
        {
          roundNumber: 4,
          title: 'Bar Raiser: Leadership Principles + Deep Dive',
          duration: '60 Minutes',
          type: 'Bar Raiser & Behavioral',
          details: 'Discussion on past challenging project conflicts, tradeoffs made under tight deadlines, and designing an efficient caching layer.',
          keyTips: 'Prepare 4-5 STAR stories mapped to Amazon Leadership Principles.'
        }
      ],
      strategyAdvice: [
        'Master data structures: Focus heavily on Trees, Graphs, Heaps, and Dynamic Programming.',
        'Practice Low-Level Design: Learn OOP design patterns (Factory, Strategy, Observer) and design real systems like Parking Lot, Rate Limiter, and Cache.',
        'STAR Method for Behavioral: Prepare real examples highlighting situation, task, action, and measurable outcome.',
        'Mock Interviews: Do at least 10 mock interviews with peers to get comfortable talking while typing code.'
      ]
    },
    interviewExperiences: [
      {
        id: 'exp-1',
        title: 'Amazon SDE-1 Off-Campus Drive 2024',
        company: 'Amazon',
        role: 'Software Development Engineer - 1',
        date: 'March 2024',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Hard',
        overallRating: '5.0',
        summary: 'A challenging 4-round off-campus interview process testing deep DSA proficiency, object-oriented design, and leadership principles.',
        rounds: [
          {
            name: 'Round 1: Online Coding Assessment',
            description: 'Platform: HackerRank. 2 Problems: (1) Minimum steps in 2D grid with obstacles (BFS), (2) Minimum cost to connect ropes (Min Heap).',
            outcome: 'Passed'
          },
          {
            name: 'Round 2: Technical Interview 1',
            description: 'Problem 1: Lowest Common Ancestor in Binary Tree with parent pointers. Problem 2: Course Schedule with topological sort cycle detection.',
            outcome: 'Passed'
          },
          {
            name: 'Round 3: Technical Interview 2 & LLD',
            description: 'Low-level design of an In-Memory Cache with LRU eviction and TTL support. Concurrency handling with ReadWriteLock.',
            outcome: 'Passed'
          },
          {
            name: 'Round 4: Bar Raiser & Leadership Principles',
            description: 'Behavioral questions on "Deliver Results" and "Customer Obsession" followed by a high-level API design problem for a flash sale service.',
            outcome: 'Passed'
          }
        ],
        keyTakeaways: 'Explaining your thought process before jumping to code is 50% of the evaluation. Interviewers care as much about communication and tradeoffs as they do about working code.'
      },
      {
        id: 'exp-2',
        title: 'Zoho Corporation - Product Developer Campus Hiring',
        company: 'Zoho',
        role: 'Product Developer',
        date: 'October 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium-Hard',
        overallRating: '4.8',
        summary: 'Zoho 5-round campus drive testing pure C/Java programming fundamentals, complex low-level application programming, and advanced design.',
        rounds: [
          {
            name: 'Round 1: Basic Programming & Aptitude',
            description: 'Pattern printing, recursion, string manipulations, and basic logical reasoning.',
            outcome: 'Passed'
          },
          {
            name: 'Round 2: Advanced Coding (3 Hours)',
            description: 'Implement a Mini Railway Reservation System with waiting list, berth allocation, and cancellation logic in Java without any external libraries.',
            outcome: 'Passed'
          },
          {
            name: 'Round 3: Tech Interview & Code Walkthrough',
            description: 'Deep dive into code written in Round 2, memory optimization, and OOP refactoring.',
            outcome: 'Passed'
          }
        ],
        keyTakeaways: 'Zoho values clean syntax, writing code without IDE auto-completion, and deep understanding of memory & data structure implementation from scratch.'
      }
    ]
  }
];

// Helper to generate remaining 11 people with full fidelity
const additionalPeople = [
  {
    id: 'person-2',
    name: 'Priya Sharma',
    role: 'Software Engineer - Core Search',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=80&auto=format&fit=crop&q=80',
    college: 'NIT Trichy',
    degree: 'B.Tech in Computer Science',
    gradYear: '2018 - 2022',
    cgpa: '9.42 / 10 CGPA',
    location: 'Bangalore, India',
    skills: ['C++', 'Distributed Systems', 'Python', 'Algorithms', 'Go', 'Kubernetes', 'gRPC', 'MapReduce'],
    skillsByCategory: {
      languages: ['C++', 'Python', 'Go', 'C'],
      frameworks: ['gRPC', 'Protobuf', 'FastAPI', 'Abseil'],
      cloudAndDevOps: ['GCP', 'Kubernetes', 'Docker', 'Borg', 'Bazel'],
      fundamentals: ['Advanced Algorithms', 'Distributed Consensus (Raft/Paxos)', 'System Design', 'Concurrency', 'Operating Systems']
    },
    bio: 'Ex-competitive programmer. Mentoring college students on Google STEP & SWE campus/off-campus interviews.',
    about: 'I am a Software Engineer at Google on the Core Search Ranking infrastructure team. Prior to Google, I competed extensively in Codeforces (Master, 2180 peak) and ICPC Regionals.\n\nI love mentoring aspiring engineers on advanced algorithmic problem solving, handling edge cases in live interviews, and preparing for Google\\'s stringent coding rounds.',
    experienceLevel: '3-5 Years',
    experienceYears: 4,
    availableForGuidance: true,
    guidanceCount: 42,
    guidanceTopics: [
      'Google SWE Interview Strategy & Rubric',
      'Advanced DSA: DP, Graphs, Segment Trees & Bitmasking',
      'Distributed Systems & System Design for Big Tech',
      'Googliness & Behavioral Round Preparation'
    ],
    mentorshipStats: {
      responseRate: '98%',
      avgResponseTime: '< 12 hours',
      studentsGuided: 42,
      rating: 5.0
    },
    addedDate: '2026-08-20',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      {
        institution: 'National Institute of Technology (NIT) Trichy',
        degree: 'B.Tech in Computer Science and Engineering',
        duration: '2018 - 2022',
        cgpa: '9.42 / 10 CGPA',
        honors: 'Institute Gold Medalist, ICPC Regional Finalist',
        coursework: ['Advanced Algorithms', 'Distributed Systems', 'Compiler Construction', 'Database Internals']
      }
    ],
    certifications: [
      {
        name: 'Google Cloud Certified Professional Cloud Architect',
        issuer: 'Google Cloud',
        issueDate: 'May 2023',
        credentialId: 'GCP-PCA-93021',
        verificationUrl: 'https://cloud.google.com/certification'
      }
    ],
    projects: [
      {
        title: 'Distributed Log-Structured Key-Value Engine',
        description: 'Implemented an LSM-tree based persistent key-value store with WAL (Write-Ahead Logging), MemTable, SSTables, and Bloom filters for fast point lookups.',
        highlights: [
          'Reduced write amplification by 35% through tiered compaction heuristics.',
          'Supported concurrent reads and writes with lock-free skip lists.'
        ],
        techStack: ['C++', 'gRPC', 'Protobuf', 'CMake', 'GoogleTest'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-lsm-tree.io'
      }
    ],
    careerJourney: [
      { stage: 'College & CP', duration: '2018 - 2021', title: 'Competitive Programming & Core Systems', description: 'Mastered C++ and advanced algorithms. Achieved Master rank on Codeforces.', status: 'completed', keyAchievement: 'Ranked Top 20 in ICPC Regionals.' },
      { stage: 'Preparation Phase', duration: 'Aug 2021 - Dec 2021', title: 'Google SWE Campus Prep', description: 'Practiced 600+ hard/medium algorithmic problems with strict time constraints.', status: 'completed', keyAchievement: 'Mastered tree DP and graphs.' },
      { stage: 'Assessment / OA', duration: 'Jan 2022', title: 'Google Online Challenge', description: 'Solved 2 complex algorithmic challenges within 60 minutes.', status: 'completed', keyAchievement: '100% test pass on first submission.' },
      { stage: 'Technical Interviews', duration: 'Feb 2022 - Mar 2022', title: '4 Google Technical Onsite Rounds', description: 'Live coding on Google Docs assessing algorithmic intuition and clean C++ code.', status: 'completed', keyAchievement: 'Strong hire feedback across all rounds.' },
      { stage: 'Offer Received', duration: 'Apr 2022', title: 'Google SWE Full-Time Offer', description: 'Received SWE-3 (L3) offer for Google Bangalore Core Search team.', status: 'completed', keyAchievement: 'Joined Google right after college graduation.' },
      { stage: 'Current Role', duration: 'Jul 2022 - Present', title: 'Software Engineer - Core Search @ Google', description: 'Optimizing ranking pipelines, query parsing latency, and building scalable indexing subsystems.', status: 'current', keyAchievement: 'Promoted to L4 Software Engineer in 2024.' }
    ],
    placementJourney: {
      targetCompany: 'Google',
      targetRole: 'Software Engineer (SWE)',
      preparationTime: '12 Months (CP + SDE Prep)',
      selectionRounds: [
        { roundNumber: 1, title: 'Google Online Challenge (GOC)', duration: '60 Minutes', type: 'Online Algorithmic Coding', details: '2 tough algorithmic problems (Segment Tree with range updates & 2D Dynamic Programming).', keyTips: 'Ensure zero syntax errors and analyze time complexities rigorously.' },
        { roundNumber: 2, title: 'Technical Round 1: Algorithms & Data Structures', duration: '45 Minutes', type: 'Live Coding (Google Docs)', details: 'Binary Search on complex monotonic function and Graph Eulerian path detection.', keyTips: 'Do not use shorthand names. Write production-grade code.' },
        { roundNumber: 3, title: 'Technical Round 2: Advanced Graph & DP', duration: '45 Minutes', type: 'Live Coding', details: 'State machine dynamic programming with bitmasking and tree decomposition.', keyTips: 'Walk through test cases with dry runs before claiming the code is complete.' },
        { roundNumber: 4, title: 'Technical Round 3 & Googliness', duration: '45 Minutes', type: 'Problem Solving + Behavioral', details: 'Designing an auto-complete prefix trie with frequency weighting, plus collaboration scenarios.', keyTips: 'Demonstrate intellectual humility and readiness to take hints.' }
      ],
      strategyAdvice: [
        'Write bug-free code on plain text editor without syntax highlighting to simulate Google Docs.',
        'Always communicate your invariants: explain why your algorithm works before writing the loop.',
        'Prepare for follow-up constraints: what if memory is limited? What if input is an infinite stream?'
      ]
    },
    interviewExperiences: [
      {
        id: 'exp-g-1',
        title: 'Google SWE Campus Placement 2022',
        company: 'Google',
        role: 'Software Engineer',
        date: 'March 2022',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Hard',
        overallRating: '5.0',
        summary: 'Intense 4-round technical interview on plain text editor emphasizing algorithmic clarity and edge-case correctness.',
        rounds: [
          { name: 'Round 1: Online Challenge', description: '2 Hard Algorithmic Questions (Dynamic Programming & Segment Tree).', outcome: 'Passed' },
          { name: 'Round 2: Technical Interview 1', description: 'Trie with top-K search queries and memory optimization for 10M words.', outcome: 'Passed' },
          { name: 'Round 3: Technical Interview 2', description: 'Graph BFS with multidimensional states and shortest path with constraints.', outcome: 'Passed' },
          { name: 'Round 4: Technical & Googliness', description: 'Concurrency-safe queue design + behavioral situations on team collaboration.', outcome: 'Passed' }
        ],
        keyTakeaways: 'Google interviewers are looking for how you respond to feedback and hints. Active collaboration is essential.'
      }
    ]
  },
  {
    id: 'person-3',
    name: 'Rohan Mehta',
    role: 'Full Stack Engineer',
    company: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=80&auto=format&fit=crop&q=80',
    college: 'BITS Pilani',
    degree: 'B.E. in Computer Science',
    gradYear: '2020 - 2024',
    cgpa: '8.75 / 10 CGPA',
    location: 'Hyderabad, India',
    skills: ['TypeScript', 'React', 'Azure', 'C# / .NET', 'GraphQL', 'Next.js', 'PostgreSQL', 'Tailwind CSS'],
    skillsByCategory: {
      languages: ['TypeScript', 'JavaScript', 'C#', 'SQL', 'Python'],
      frameworks: ['React', 'Next.js', '.NET Core', 'Node.js', 'Tailwind CSS'],
      cloudAndDevOps: ['Azure (App Services, Cosmos DB)', 'Docker', 'Azure DevOps', 'GitHub Actions'],
      fundamentals: ['Object-Oriented Design', 'Design Patterns', 'Web Performance & Accessibility', 'REST & GraphQL APIs', 'DSA']
    },
    bio: 'Passionate about building scalable UI components and enterprise cloud microservices on Azure. Mentoring on full stack career pathways.',
    about: 'I work at Microsoft India Development Center (IDC) on the Microsoft 365 core collaboration web client. I bridge the gap between pixel-perfect responsive web design and high-performance cloud backends on Azure.',
    experienceLevel: '1-2 Years',
    experienceYears: 1.5,
    availableForGuidance: true,
    guidanceCount: 18,
    guidanceTopics: [
      'Microsoft Engage & Campus Interview Process',
      'Full Stack Architecture & React/Next.js Best Practices',
      'Low-Level Design for Web Applications'
    ],
    mentorshipStats: { responseRate: '95%', avgResponseTime: '< 24 hours', studentsGuided: 18, rating: 4.9 },
    addedDate: '2026-08-10',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      {
        institution: 'BITS Pilani, Hyderabad Campus',
        degree: 'B.E. in Computer Science',
        duration: '2020 - 2024',
        cgpa: '8.75 / 10 CGPA',
        honors: 'Dean\\'s Merit List, Microsoft Student Ambassador',
        coursework: ['Web Technologies', 'Software Engineering', 'Data Structures', 'Database Systems']
      }
    ],
    certifications: [
      { name: 'Microsoft Certified: Azure Developer Associate (AZ-204)', issuer: 'Microsoft', issueDate: 'Nov 2023', credentialId: 'MS-AZ204-74921', verificationUrl: 'https://learn.microsoft.com' }
    ],
    projects: [
      {
        title: 'Enterprise Kanban & Workflow Orchestrator',
        description: 'Built a real-time Kanban management platform supporting drag-and-drop swimlanes, sub-task hierarchies, and automated CI/CD webhook triggers.',
        highlights: ['Rendered 10,000+ task cards smoothly with virtualized DOM lists.', 'Integrated optimistic UI updates and real-time multiplayer cursors.'],
        techStack: ['TypeScript', 'React', 'Next.js', '.NET Core', 'Cosmos DB', 'Azure'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-kanban-flow.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Web Dev', duration: '2020 - 2022', title: 'Full Stack Specialization', description: 'Built open-source web applications with React and TypeScript.', status: 'completed', keyAchievement: 'Acquired deep proficiency in frontend architecture.' },
      { stage: 'Technical Interviews', duration: 'Aug 2023', title: 'Microsoft Technical Rounds', description: '3 Rounds covering DSA, OOP design, and System Architecture.', status: 'completed', keyAchievement: 'Direct offer received.' },
      { stage: 'Current Role', duration: 'Jul 2024 - Present', title: 'Full Stack Engineer @ Microsoft', description: 'Engineering resilient web components for Microsoft 365 suite.', status: 'current', keyAchievement: 'Shipped high-performance canvas collaboration feature.' }
    ],
    placementJourney: {
      targetCompany: 'Microsoft',
      targetRole: 'Software Engineer (Full Stack)',
      preparationTime: '5 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Codility Test', duration: '75 Minutes', type: '3 Coding Questions', details: 'Array manipulation and Tree traversal.', keyTips: 'Clean code structure.' },
        { roundNumber: 2, title: 'Technical Round 1', duration: '60 Minutes', type: 'Live Coding', details: 'LRU Cache and binary trees.', keyTips: 'Handle edge cases.' }
      ],
      strategyAdvice: ['Balance DSA and System Design: Microsoft values solid architectural reasoning along with coding.']
    },
    interviewExperiences: [
      {
        id: 'exp-ms-1',
        title: 'Microsoft Campus Placement 2023',
        company: 'Microsoft',
        role: 'Software Engineer',
        date: 'September 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium-Hard',
        overallRating: '4.9',
        summary: 'Comprehensive 4-round evaluation covering Codility test, core DSA, web design patterns, and managerial fit.',
        rounds: [
          { name: 'Round 1: Codility Online Test', description: '3 Problems: Arrays, Binary Trees, and Greedy intervals.', outcome: 'Passed' },
          { name: 'Round 2: DSA & Coding', description: 'Clone Graph and Zigzag Level Order Tree traversal.', outcome: 'Passed' }
        ],
        keyTakeaways: 'Maintainable code and design patterns are prioritized.'
      }
    ]
  },
  {
    id: 'person-4',
    name: 'Sneha Patel',
    role: 'Frontend Developer',
    company: 'Zoho',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&auto=format&fit=crop&q=80',
    college: 'PSG College of Technology',
    degree: 'B.Tech in Information Technology',
    gradYear: '2021 - 2025',
    cgpa: '8.65 / 10 CGPA',
    location: 'Chennai, India',
    skills: ['JavaScript', 'React', 'CSS3', 'REST APIs', 'HTML5', 'Redux Toolkit', 'Tailwind CSS', 'Webpack'],
    skillsByCategory: {
      languages: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Java', 'C'],
      frameworks: ['React', 'Redux Toolkit', 'Tailwind CSS', 'Vite', 'Bootstrap'],
      cloudAndDevOps: ['Git', 'GitHub', 'Netlify', 'Vercel'],
      fundamentals: ['DOM Manipulation', 'Event Loop & Async JS', 'Browser Rendering', 'OOP Concepts', 'Data Structures']
    },
    bio: 'Cracked Zoho campus placement with strong foundations in vanilla JS and UI engineering fundamentals. Guiding on Zoho rounds & frontend prep.',
    about: 'I am a Frontend Developer at Zoho working on Zoho CRM\\'s rich canvas modules. I secured my role directly through Zoho\\'s on-campus recruitment drive at PSG College of Technology.',
    experienceLevel: 'Entry Level (Campus Placement)',
    experienceYears: 0.8,
    availableForGuidance: true,
    guidanceCount: 31,
    guidanceTopics: [
      'Zoho Campus Recruitment 5-Round Roadmap',
      'Vanilla JavaScript & DOM Manipulation Mastery',
      'Advanced Application Programming (Round 2 Prep)'
    ],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 6 hours', studentsGuided: 31, rating: 4.9 },
    addedDate: '2026-08-25',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'PSG College of Technology', degree: 'B.Tech in Information Technology', duration: '2021 - 2025', cgpa: '8.65 / 10 CGPA', honors: 'Winner of Web Development Hackathon 2024', coursework: ['Data Structures', 'Web Engineering', 'Object-Oriented Programming'] }
    ],
    certifications: [
      { name: 'Meta Front-End Developer Professional Certificate', issuer: 'Meta (Coursera)', issueDate: 'Jan 2024', credentialId: 'META-FED-382910', verificationUrl: 'https://coursera.org' }
    ],
    projects: [
      {
        title: 'Interactive Data Visualizer & Canvas Engine',
        description: 'Constructed an open-source chart and graph rendering library from scratch using HTML5 Canvas API without external charting libraries.',
        highlights: ['Engineered custom bezier curve smoothing and dynamic zooming with 60fps rendering.', 'Reduced bundle footprint to under 12KB gzipped.'],
        techStack: ['JavaScript', 'HTML5 Canvas', 'CSS3', 'Vite'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-canvas-charts.io'
      }
    ],
    careerJourney: [
      { stage: 'College & UI Basics', duration: '2021 - 2023', title: 'Vanilla JS & Web Engineering', description: 'Built mini games in pure JavaScript to master closures and DOM APIs.', status: 'completed', keyAchievement: 'Won 1st place in PSG Web Hackathon.' },
      { stage: 'Technical Interviews', duration: 'Sep 2024', title: 'Zoho Technical Rounds', description: 'Line-by-line code review of Round 2 submission, followed by advanced OOP.', status: 'completed', keyAchievement: 'Selected for Zoho CRM team.' },
      { stage: 'Current Role', duration: 'Jan 2025 - Present', title: 'Frontend Developer @ Zoho', description: 'Developing high-performance CRM interactive interfaces.', status: 'current', keyAchievement: 'Shipped dynamic custom form builder.' }
    ],
    placementJourney: {
      targetCompany: 'Zoho',
      targetRole: 'Frontend / Product Developer',
      preparationTime: '4 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Basic Programming & Aptitude', duration: '90 Minutes', type: 'Written Test', details: '30 Aptitude questions + 20 Output prediction questions in C/Java.', keyTips: 'Understand pointer arithmetic thoroughly.' },
        { roundNumber: 2, title: 'Advanced Coding (Application Round)', duration: '3 Hours', type: 'Full System Implementation', details: 'Build Toll Gate Management System in Java/C++.', keyTips: 'Structure code into clean classes (OOP).' }
      ],
      strategyAdvice: ['Do not rely on IDE auto-complete: practice coding in Notepad or simple editors.']
    },
    interviewExperiences: [
      {
        id: 'exp-zh-1',
        title: 'Zoho Corporation Campus Drive 2024',
        company: 'Zoho',
        role: 'Product Developer',
        date: 'September 2024',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium-Hard',
        overallRating: '5.0',
        summary: 'Rigorous campus process testing core programming aptitude, 3-hour application development, and live code defense.',
        rounds: [
          { name: 'Round 1: Written Aptitude & C Outputs', description: 'Pattern printing and recursion output tracing.', outcome: 'Passed' },
          { name: 'Round 2: Application Development (Toll Gate)', description: 'Implemented Toll Gate management with VIP passes and cash reports.', outcome: 'Passed' }
        ],
        keyTakeaways: 'Zoho interviewers value self-sufficiency, clean code without external dependencies, and clear reasoning.'
      }
    ]
  },
  {
    id: 'person-5',
    name: 'Vikramaditya Iyer',
    role: 'Senior Cloud Consultant',
    company: 'Accenture',
    companyLogo: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=80&auto=format&fit=crop&q=80',
    college: 'Vellore Institute of Technology',
    degree: 'B.Tech in Computer Science',
    gradYear: '2019 - 2023',
    cgpa: '8.40 / 10 CGPA',
    location: 'Pune, India',
    skills: ['AWS', 'DevOps', 'Docker', 'Kubernetes', 'Terraform', 'CI/CD', 'Linux', 'Python'],
    skillsByCategory: {
      languages: ['Python', 'Bash / Shell', 'Go', 'SQL'],
      frameworks: ['Terraform', 'Ansible', 'Helm', 'Flask'],
      cloudAndDevOps: ['AWS (EKS, IAM, CloudFormation, VPC)', 'Kubernetes', 'Docker', 'Jenkins', 'GitHub Actions'],
      fundamentals: ['Cloud Architecture', 'Site Reliability Engineering', 'Networking & DNS', 'Security & Compliance', 'Linux Internals']
    },
    bio: 'Certified AWS Solutions Architect helping candidates prepare for cloud consulting & DevOps roles.',
    about: 'I am a Cloud Consultant at Accenture Cloud First practice. I help Fortune 500 enterprises migrate legacy on-premise infrastructure to cloud-native AWS and Kubernetes platforms.',
    experienceLevel: '3-5 Years',
    experienceYears: 5,
    availableForGuidance: false,
    guidanceCount: 15,
    guidanceTopics: ['AWS Cloud Architect Certification Roadmap', 'DevOps & Kubernetes Practical Interview Prep'],
    mentorshipStats: { responseRate: '85%', avgResponseTime: '2-3 days', studentsGuided: 15, rating: 4.8 },
    addedDate: '2026-07-28',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Vellore Institute of Technology (VIT)', degree: 'B.Tech in Computer Science and Engineering', duration: '2019 - 2023', cgpa: '8.40 / 10 CGPA', honors: 'Lead Organizer of Cloud Computing Summit', coursework: ['Computer Networks', 'Operating Systems', 'Cloud Computing'] }
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect – Professional', issuer: 'Amazon Web Services', issueDate: 'Jun 2023', credentialId: 'AWS-SAP-192834', verificationUrl: 'https://aws.amazon.com' }
    ],
    projects: [
      {
        title: 'Automated Multi-Region Kubernetes Failover',
        description: 'Architected automated disaster recovery for EKS clusters across 2 AWS regions using Route53 DNS health checks and ArgoCD sync.',
        highlights: ['Reduced RTO from 45 minutes to under 90 seconds.', 'Automated zero-downtime rolling updates.'],
        techStack: ['AWS EKS', 'Terraform', 'ArgoCD', 'Kubernetes', 'Helm'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-k8s-dr.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Linux', duration: '2019 - 2022', title: 'Mastering Linux & Networking', description: 'Configured self-hosted homelabs and passed AWS certs.', status: 'completed', keyAchievement: 'AWS Certified.' },
      { stage: 'Current Role', duration: 'Jul 2023 - Present', title: 'Senior Cloud Consultant @ Accenture', description: 'Leading cloud modernization for global banking clients.', status: 'current', keyAchievement: 'Migrated 120+ workloads to AWS EKS.' }
    ],
    placementJourney: {
      targetCompany: 'Accenture',
      targetRole: 'Cloud Consultant',
      preparationTime: '6 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Cognitive & Technical Assessment', duration: '90 Minutes', type: 'Online Exam', details: 'Cloud concepts and Networking.', keyTips: 'Review CIDR blocks and subnetting.' }
      ],
      strategyAdvice: ['Master core networking: DNS, TCP/IP, VPC peering, NAT gateways, and load balancers.']
    },
    interviewExperiences: [
      {
        id: 'exp-ac-1',
        title: 'Accenture Cloud First Consultant Drive',
        company: 'Accenture',
        role: 'Cloud Consultant',
        date: 'January 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium',
        overallRating: '4.7',
        summary: 'Focused evaluation on cloud architecture principles and infrastructure automation.',
        rounds: [{ name: 'Round 1: Cloud Assessment', description: 'Terraform, Docker, and AWS services.', outcome: 'Passed' }],
        keyTakeaways: 'Practical hands-on knowledge with Terraform sets you apart.'
      }
    ]
  },
  {
    id: 'person-6',
    name: 'Ananya Reddy',
    role: 'Digital Specialist Engineer',
    company: 'Infosys',
    companyLogo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&auto=format&fit=crop&q=80',
    college: 'Amrita Vishwa Vidyapeetham',
    degree: 'B.Tech in Computer Science',
    gradYear: '2021 - 2025',
    cgpa: '8.90 / 10 CGPA',
    location: 'Bangalore, India',
    skills: ['Python', 'Django', 'SQL', 'FastAPI', 'PostgreSQL', 'Docker', 'Data Structures', 'REST APIs'],
    skillsByCategory: {
      languages: ['Python', 'SQL', 'C++', 'JavaScript'],
      frameworks: ['Django', 'FastAPI', 'Flask', 'Celery'],
      cloudAndDevOps: ['Docker', 'AWS (EC2, RDS)', 'Git', 'Postman'],
      fundamentals: ['Data Structures & Algorithms', 'Relational Databases', 'API Security & JWT', 'OOP in Python']
    },
    bio: 'Cleared InfyTQ and Infosys DSE rounds. Happy to share DSA roadmap & interview tips.',
    about: 'I am a Digital Specialist Engineer (DSE) at Infosys working on backend microservices with Python and FastAPI. I qualified for the DSE profile through InfyTQ with a 92% score.',
    experienceLevel: 'Entry Level (Campus Placement)',
    experienceYears: 1,
    availableForGuidance: true,
    guidanceCount: 29,
    guidanceTopics: ['Infosys DSE / Specialist Programmer InfyTQ Strategy', 'Python DSA & Object-Oriented Programming', 'Backend API Development with FastAPI'],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 10 hours', studentsGuided: 29, rating: 4.9 },
    addedDate: '2026-08-22',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Amrita Vishwa Vidyapeetham', degree: 'B.Tech in Computer Science', duration: '2021 - 2025', cgpa: '8.90 / 10 CGPA', honors: 'InfyTQ Certified Professional', coursework: ['Data Structures & Algorithms', 'Python Programming', 'Database Systems'] }
    ],
    certifications: [
      { name: 'Infosys Certified Software Programmer', issuer: 'Infosys', issueDate: 'Jul 2024', credentialId: 'INFY-DSE-83921', verificationUrl: 'https://infytq.onwingspan.com' }
    ],
    projects: [
      {
        title: 'Asynchronous Job Processing Microservice',
        description: 'Engineered a resilient background worker system using FastAPI, Redis, and Celery for processing PDF invoice parsing and OCR extraction.',
        highlights: ['Processed 500+ document jobs concurrently with automated retry queues.', 'Integrated JWT authentication.'],
        techStack: ['Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Docker'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-async-jobs.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Python', duration: '2021 - 2023', title: 'Python & Web Development', description: 'Learned backend development and solved 300+ LeetCode problems in Python.', status: 'completed', keyAchievement: 'InfyTQ Top Scorer.' },
      { stage: 'Current Role', duration: 'Jan 2025 - Present', title: 'Digital Specialist Engineer @ Infosys', description: 'Developing high-throughput cloud APIs for financial services clients.', status: 'current', keyAchievement: 'Rising Star Award.' }
    ],
    placementJourney: {
      targetCompany: 'Infosys',
      targetRole: 'Digital Specialist Engineer (DSE)',
      preparationTime: '4 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'InfyTQ Certification Exam', duration: '180 Minutes', type: 'Hands-on Coding + MCQs', details: '2 Coding problems + 20 DBMS/SQL MCQs.', keyTips: 'Practice complex SQL joins.' }
      ],
      strategyAdvice: ['InfyTQ is one of the best direct routes to high packages at Infosys.']
    },
    interviewExperiences: [
      {
        id: 'exp-infy-1',
        title: 'Infosys DSE Hiring via InfyTQ 2024',
        company: 'Infosys',
        role: 'Digital Specialist Engineer',
        date: 'May 2024',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium',
        overallRating: '4.8',
        summary: 'Smooth interview experience emphasizing strong fundamental programming skills and database queries.',
        rounds: [{ name: 'Round 1: InfyTQ Qualifier', description: '2 Coding questions on string manipulation.', outcome: 'Passed' }],
        keyTakeaways: 'Good grasp of SQL and core data structures guarantees success in DSE rounds.'
      }
    ]
  },
  {
    id: 'person-7',
    name: 'Karthik Raja',
    role: 'Systems Engineer - Innovator',
    company: 'TCS',
    companyLogo: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=80&auto=format&fit=crop&q=80',
    college: 'Sri Krishna College of Engineering and Technology',
    degree: 'B.E. in Computer Science',
    gradYear: '2020 - 2024',
    cgpa: '8.80 / 10 CGPA',
    location: 'Coimbatore, India',
    skills: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'Kafka', 'Docker', 'Kubernetes', 'Redis'],
    skillsByCategory: {
      languages: ['Java', 'SQL', 'C++', 'Python'],
      frameworks: ['Spring Boot', 'Spring Cloud', 'Hibernate', 'JUnit'],
      cloudAndDevOps: ['Docker', 'Kubernetes', 'AWS', 'Git', 'Maven'],
      fundamentals: ['Microservices Patterns', 'Database Indexing', 'Concurrency in Java', 'Data Structures']
    },
    bio: 'Cracked TCS Digital through TCS NQT. Mentoring on aptitude, coding rounds and technical interviews.',
    about: 'I am a Systems Engineer at TCS working on core banking transformation projects using Java microservices and Apache Kafka. I cracked TCS Digital via TCS NQT and was later promoted to the Innovator cadre.',
    experienceLevel: '1-2 Years',
    experienceYears: 2,
    availableForGuidance: true,
    guidanceCount: 36,
    guidanceTopics: ['TCS NQT Digital & Prime Preparation Blueprint', 'Java Spring Boot & Microservices for Placements'],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 12 hours', studentsGuided: 36, rating: 4.9 },
    addedDate: '2026-08-18',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Sri Krishna College of Engineering and Technology (SKCET)', degree: 'B.E. in Computer Science and Engineering', duration: '2020 - 2024', cgpa: '8.80 / 10 CGPA', honors: 'TCS CodeVita Top 2% National Rank', coursework: ['Data Structures', 'Operating Systems', 'Java Enterprise Architecture'] }
    ],
    certifications: [
      { name: 'Spring Professional Certified', issuer: 'VMware', issueDate: 'Sep 2023', credentialId: 'VMW-SPRING-49102', verificationUrl: 'https://vmware.com' }
    ],
    projects: [
      {
        title: 'Event-Driven Banking Transaction Pipeline',
        description: 'Built an event-driven microservices architecture using Spring Boot, Apache Kafka, and PostgreSQL for real-time fraud detection and ledger accounting.',
        highlights: ['Processed 15,000 transaction events/sec with Kafka consumer groups.', 'Maintained strict ACID transactions with 2PC distributed transaction pattern.'],
        techStack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Docker', 'Redis'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-banking-kafka.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Java', duration: '2020 - 2023', title: 'Core Java & Backend Specialization', description: 'Mastered Java multi-threading and Spring Framework.', status: 'completed', keyAchievement: 'TCS NQT 98.4th Percentile.' },
      { stage: 'Current Role', duration: 'May 2024 - Present', title: 'Systems Engineer - Innovator @ TCS', description: 'Building modern cloud microservices for global banking enterprise.', status: 'current', keyAchievement: 'Zero-defect payment migration.' }
    ],
    placementJourney: {
      targetCompany: 'TCS',
      targetRole: 'Systems Engineer (Digital / Prime)',
      preparationTime: '4 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'TCS NQT Advanced Coding Test', duration: '150 Minutes', type: 'Cognitive + Coding', details: 'Aptitude, Reasoning + 2 Coding questions.', keyTips: 'Complete aptitude quickly.' }
      ],
      strategyAdvice: ['Focus on Java 8+ features: Lambda expressions, Streams API, and Optional class.']
    },
    interviewExperiences: [
      {
        id: 'exp-tcs-1',
        title: 'TCS Digital Off-Campus Drive 2023',
        company: 'TCS',
        role: 'Systems Engineer - Digital',
        date: 'September 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium',
        overallRating: '4.8',
        summary: 'Thorough evaluation of core Java knowledge, database indexing, and problem solving speed.',
        rounds: [{ name: 'Round 1: TCS NQT Exam', description: 'Matrix spiral rotation and DP knapsack variation.', outcome: 'Passed' }],
        keyTakeaways: 'Having strong grasp of Spring Boot and Java concurrency gives a massive advantage.'
      }
    ]
  },
  {
    id: 'person-8',
    name: 'Divya Nair',
    role: 'Product Engineer',
    company: 'Zoho',
    companyLogo: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=80&auto=format&fit=crop&q=80',
    college: 'College of Engineering Guindy (CEG)',
    degree: 'B.E. in Computer Science',
    gradYear: '2020 - 2024',
    cgpa: '8.95 / 10 CGPA',
    location: 'Chennai, India',
    skills: ['Java', 'C++', 'Data Structures', 'OOP', 'System Design', 'SQL', 'Algorithms'],
    skillsByCategory: {
      languages: ['Java', 'C++', 'C', 'SQL'],
      frameworks: ['Java Servlets', 'Spring Boot', 'JDBC'],
      cloudAndDevOps: ['Git', 'Linux', 'Docker'],
      fundamentals: ['Object-Oriented Design', 'Low-Level System Design (LLD)', 'Data Structures & Algorithms', 'Operating Systems']
    },
    bio: 'Deep understanding of OOP design, system design basics, and Zoho 5-round interview process.',
    about: 'I am a Product Engineer at Zoho working on Zoho Books backend architecture. I graduated from College of Engineering Guindy (CEG) and cracked Zoho with the highest technical rating.',
    experienceLevel: '1-2 Years',
    experienceYears: 2.5,
    availableForGuidance: true,
    guidanceCount: 22,
    guidanceTopics: ['Zoho Round 2 Advanced Coding (Application Round) Masterclass', 'Object-Oriented Design Patterns for Interview Rounds'],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 18 hours', studentsGuided: 22, rating: 5.0 },
    addedDate: '2026-08-05',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'College of Engineering Guindy (CEG), Anna University', degree: 'B.E. in Computer Science and Engineering', duration: '2020 - 2024', cgpa: '8.95 / 10 CGPA', honors: 'CEG Tech Symposium Secretary', coursework: ['Object-Oriented Analysis & Design', 'Data Structures', 'Database Internals'] }
    ],
    certifications: [
      { name: 'Oracle Certified Professional Java Developer', issuer: 'Oracle', issueDate: 'Nov 2023', credentialId: 'OCP-DIVYA-9201', verificationUrl: 'https://oracle.com' }
    ],
    projects: [
      {
        title: 'Multi-Tenant Accounting & Ledger Engine',
        description: 'Engineered a double-entry bookkeeping ledger engine in Java with automated currency conversions and balance validation.',
        highlights: ['Guaranteed zero balance discrepancies across 100,000 simulated simultaneous transactions.', 'Pure Java and SQLite with zero external dependencies.'],
        techStack: ['Java', 'JDBC', 'SQLite', 'Design Patterns'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-accounting-engine.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Core OOP', duration: '2020 - 2023', title: 'Mastering OOP & Low-Level Design', description: 'Deep dive into design patterns: Factory, Strategy, Observer.', status: 'completed', keyAchievement: 'Solved 100+ LLD problems.' },
      { stage: 'Current Role', duration: 'Jun 2024 - Present', title: 'Product Engineer @ Zoho', description: 'Building financial computation modules for Zoho Books.', status: 'current', keyAchievement: 'Shipped automated GST reconciliation engine.' }
    ],
    placementJourney: {
      targetCompany: 'Zoho',
      targetRole: 'Product Engineer',
      preparationTime: '5 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Round 1: Written Programming', duration: '90 Minutes', type: 'Problem Solving', details: 'Arrays and string manipulation in Java/C.', keyTips: 'Ensure edge case coverage.' }
      ],
      strategyAdvice: ['Split logic into distinct classes: Passenger, Ticket, BookingService, BerthManager.']
    },
    interviewExperiences: [
      {
        id: 'exp-zh-divya-1',
        title: 'Zoho Product Engineer Campus Drive',
        company: 'Zoho',
        role: 'Product Engineer',
        date: 'October 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium-Hard',
        overallRating: '5.0',
        summary: 'Thorough evaluation of raw coding skills, OOP design principles, and ability to handle changing requirements.',
        rounds: [{ name: 'Round 1: Basic Coding', description: 'Pattern printing and string permutations.', outcome: 'Passed' }],
        keyTakeaways: 'Writing clean, self-documenting code with OOP principles is the number one differentiator at Zoho.'
      }
    ]
  },
  {
    id: 'person-9',
    name: 'Siddharth Verma',
    role: 'Backend SDE',
    company: 'Amazon',
    companyLogo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=80&auto=format&fit=crop&q=80',
    college: 'IIT Madras',
    degree: 'B.Tech in Computer Science',
    gradYear: '2019 - 2023',
    cgpa: '9.10 / 10 CGPA',
    location: 'Bangalore, India',
    skills: ['Go', 'Kafka', 'DynamoDB', 'AWS', 'Java', 'Distributed Systems', 'Redis', 'gRPC'],
    skillsByCategory: {
      languages: ['Go', 'Java', 'Python', 'C++'],
      frameworks: ['Gin', 'Spring Boot', 'gRPC', 'Protobuf'],
      cloudAndDevOps: ['AWS (DynamoDB, SQS, SNS, ECS)', 'Kafka', 'Docker', 'Terraform'],
      fundamentals: ['Distributed Systems', 'Event-Driven Architecture', 'High-Throughput Messaging', 'DSA']
    },
    bio: 'Working on high-throughput order management services at Amazon. Passionate about distributed concurrency.',
    about: 'I am a Backend SDE at Amazon working on the Retail Order Processing subsystem. Our services handle tens of thousands of orders per minute during Great Indian Festival sales.',
    experienceLevel: '3-5 Years',
    experienceYears: 3.5,
    availableForGuidance: true,
    guidanceCount: 48,
    guidanceTopics: ['Amazon SDE-1 / SDE-2 Backend Interview Preparation', 'Distributed Systems & Event-Driven Architecture'],
    mentorshipStats: { responseRate: '96%', avgResponseTime: '< 24 hours', studentsGuided: 48, rating: 4.9 },
    addedDate: '2026-08-27',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Indian Institute of Technology (IIT) Madras', degree: 'B.Tech in Computer Science and Engineering', duration: '2019 - 2023', cgpa: '9.10 / 10 CGPA', honors: 'Institute Merit Scholar', coursework: ['Advanced Distributed Systems', 'Parallel Programming', 'Database Systems'] }
    ],
    certifications: [
      { name: 'AWS Certified Developer – Associate', issuer: 'Amazon Web Services', issueDate: 'Jan 2024', credentialId: 'AWS-DEV-39201', verificationUrl: 'https://aws.amazon.com' }
    ],
    projects: [
      {
        title: 'Distributed Rate Limiting Gateway in Go',
        description: 'Constructed an ultra-low latency API gateway in Go using Redis token bucket and sliding window counter algorithms.',
        highlights: ['Handled 65,000 requests/sec with p99 latency under 2.1ms.', 'Implemented token bucket fallback for local in-memory degradation.'],
        techStack: ['Go', 'Redis', 'gRPC', 'Prometheus', 'Docker'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-rate-limiter.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Systems', duration: '2019 - 2022', title: 'Distributed Systems & Go', description: 'Undergraduate research in distributed fault tolerance.', status: 'completed', keyAchievement: 'Published research paper.' },
      { stage: 'Current Role', duration: 'Jul 2023 - Present', title: 'Backend SDE @ Amazon', description: 'Scaling order fulfillment microservices.', status: 'current', keyAchievement: 'Architected event stream consumer processing \$10M+ daily transactions.' }
    ],
    placementJourney: {
      targetCompany: 'Amazon',
      targetRole: 'Backend SDE',
      preparationTime: '6 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Online Assessment', duration: '90 Minutes', type: 'Coding + Work Style', details: '2 Algorithmic challenges + Amazon culture simulation.', keyTips: 'Clean modular functions.' }
      ],
      strategyAdvice: ['Have 2 detailed STAR stories ready for every leadership principle.']
    },
    interviewExperiences: [
      {
        id: 'exp-amz-sid-1',
        title: 'Amazon SDE Placement Drive',
        company: 'Amazon',
        role: 'Software Development Engineer',
        date: 'November 2022',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Hard',
        overallRating: '5.0',
        summary: 'Rigorous 4-round technical process testing high-performance coding, concurrency, and behavioral alignment.',
        rounds: [{ name: 'Round 1: Online Assessment', description: '2 Hard LeetCode style problems.', outcome: 'Passed' }],
        keyTakeaways: 'Structure all behavioral responses with clear context, actions taken, and quantitative metrics.'
      }
    ]
  },
  {
    id: 'person-10',
    name: 'Meera Krishnan',
    role: 'Project Engineer - Cloud & AI',
    company: 'Wipro',
    companyLogo: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=80&auto=format&fit=crop&q=80',
    college: 'Government College of Technology (GCT)',
    degree: 'B.E. in Electronics & Communication',
    gradYear: '2021 - 2025',
    cgpa: '8.55 / 10 CGPA',
    location: 'Coimbatore, India',
    skills: ['Python', 'Machine Learning', 'SQL', 'GCP', 'Pandas', 'Scikit-Learn', 'FastAPI', 'Data Analytics'],
    skillsByCategory: {
      languages: ['Python', 'SQL', 'C++', 'R'],
      frameworks: ['Scikit-Learn', 'FastAPI', 'Pandas', 'NumPy', 'Flask'],
      cloudAndDevOps: ['Google Cloud Platform (GCP)', 'Docker', 'Git'],
      fundamentals: ['Machine Learning Foundations', 'Data Preprocessing & EDA', 'Database Management', 'Problem Solving']
    },
    bio: 'Wipro Elite & Turbo qualifier. Assisting non-CS & circuit branch juniors with resume tailoring and campus placement prep.',
    about: 'I am a Project Engineer at Wipro working on enterprise AI enablement and cloud data pipelines. Coming from an Electronics and Communication background, I self-taught Python, machine learning, and data structures to crack Wipro Turbo.',
    experienceLevel: 'Entry Level (Campus Placement)',
    experienceYears: 1,
    availableForGuidance: true,
    guidanceCount: 19,
    guidanceTopics: ['Non-CS to Tech Career Transition Strategy', 'Wipro Elite & Turbo Preparation Blueprint'],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 12 hours', studentsGuided: 19, rating: 4.8 },
    addedDate: '2026-08-12',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Government College of Technology (GCT), Coimbatore', degree: 'B.E. in Electronics and Communication Engineering', duration: '2021 - 2025', cgpa: '8.55 / 10 CGPA', honors: 'President of Women in Engineering Chapter', coursework: ['Data Structures', 'Python for Data Science', 'Computer Networks'] }
    ],
    certifications: [
      { name: 'Google Cloud Associate Cloud Engineer', issuer: 'Google Cloud', issueDate: 'Feb 2024', credentialId: 'GCP-ACE-98201', verificationUrl: 'https://cloud.google.com' }
    ],
    projects: [
      {
        title: 'Customer Churn Prediction & Analytics Pipeline',
        description: 'Constructed an end-to-end machine learning pipeline predicting telecom subscriber churn with 89% precision.',
        highlights: ['Deployed model inference API with sub-100ms latency using FastAPI and Docker.', 'Built interactive dashboard for stakeholders.'],
        techStack: ['Python', 'Scikit-Learn', 'FastAPI', 'GCP', 'Docker', 'Streamlit'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-churn-pipeline.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Transition', duration: '2021 - 2023', title: 'Transition to Software & AI', description: 'Mastered Python and machine learning.', status: 'completed', keyAchievement: 'Built 4 portfolio projects.' },
      { stage: 'Current Role', duration: 'Jan 2025 - Present', title: 'Project Engineer @ Wipro', description: 'Building AI data ingestion pipelines on Google Cloud.', status: 'current', keyAchievement: 'Deployed production data pipeline.' }
    ],
    placementJourney: {
      targetCompany: 'Wipro',
      targetRole: 'Project Engineer - Turbo',
      preparationTime: '4 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Wipro National Talent Hunt', duration: '120 Minutes', type: 'Aptitude + Essay + Coding', details: 'Aptitude, communication, and 2 coding questions in Python.', keyTips: 'Ensure essay has clear structure.' }
      ],
      strategyAdvice: ['Non-CS students should focus on having 2 solid projects to showcase hands-on coding ability.']
    },
    interviewExperiences: [
      {
        id: 'exp-wipro-1',
        title: 'Wipro Turbo Campus Hiring 2024',
        company: 'Wipro',
        role: 'Project Engineer - Turbo',
        date: 'September 2024',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium',
        overallRating: '4.8',
        summary: 'Supportive interview panel that focused on project depth and foundational problem solving.',
        rounds: [{ name: 'Round 1: Online Assessment', description: 'Aptitude and 2 Coding questions.', outcome: 'Passed' }],
        keyTakeaways: 'Demonstrating genuine enthusiasm and explaining real project challenges makes a strong impression.'
      }
    ]
  },
  {
    id: 'person-11',
    name: 'Gaurav Sen',
    role: 'Staff Software Engineer',
    company: 'Google',
    companyLogo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=80&auto=format&fit=crop&q=80',
    college: 'IIT Kharagpur',
    degree: 'B.Tech in Computer Science',
    gradYear: '2015 - 2019',
    cgpa: '9.35 / 10 CGPA',
    location: 'Remote, India',
    skills: ['System Design', 'Go', 'Kubernetes', 'Microservices', 'Distributed Systems', 'Kafka', 'Cassandra', 'Architecture'],
    skillsByCategory: {
      languages: ['Go', 'Java', 'C++', 'Python'],
      frameworks: ['gRPC', 'Kafka', 'Kubernetes', 'Docker'],
      cloudAndDevOps: ['GCP', 'AWS', 'Terraform', 'Prometheus'],
      fundamentals: ['High-Level System Design (HLD)', 'Low-Level System Design (LLD)', 'Distributed Consensus', 'Scalability & Reliability']
    },
    bio: 'Author of scalable architecture guides. Advising on L4/L5 system design and behavioral rounds.',
    about: 'I am a Staff Software Engineer at Google with 7+ years of experience designing massive distributed systems that serve hundreds of millions of users daily.',
    experienceLevel: 'Senior (5+ Years)',
    experienceYears: 7,
    availableForGuidance: false,
    guidanceCount: 85,
    guidanceTopics: ['High-Level System Design (HLD) Mastery', 'L5/L6 Staff Engineer Interview Expectations'],
    mentorshipStats: { responseRate: '75%', avgResponseTime: '3-4 days', studentsGuided: 85, rating: 5.0 },
    addedDate: '2026-07-15',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'Indian Institute of Technology (IIT) Kharagpur', degree: 'B.Tech in Computer Science and Engineering', duration: '2015 - 2019', cgpa: '9.35 / 10 CGPA', honors: 'President Gold Medalist', coursework: ['Distributed Systems', 'Advanced Database Internals'] }
    ],
    certifications: [
      { name: 'Google Certified Professional Cloud DevOps Engineer', issuer: 'Google Cloud', issueDate: 'Oct 2022', credentialId: 'GCP-DEV-29104', verificationUrl: 'https://cloud.google.com' }
    ],
    projects: [
      {
        title: 'High-Throughput Global Distributed Message Broker',
        description: 'Designed a distributed publish-subscribe log broker in Go supporting partitioned topic retention and cross-datacenter replication.',
        highlights: ['Achieved 1.2M messages/sec with sustained sub-5ms latency.', 'Implemented consensus-backed partition leader re-election in under 500ms.'],
        techStack: ['Go', 'Raft', 'gRPC', 'RocksDB', 'Docker'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-log-broker.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Foundations', duration: '2015 - 2019', title: 'IIT Kharagpur CS & Systems', description: 'Deep study of operating systems and network protocols.', status: 'completed', keyAchievement: 'Graduated top of class.' },
      { stage: 'Current Role', duration: '2023 - Present', title: 'Staff Software Engineer @ Google', description: 'Leading global infrastructure architecture initiatives.', status: 'current', keyAchievement: 'Spearheaded distributed cache deployment.' }
    ],
    placementJourney: {
      targetCompany: 'Google',
      targetRole: 'Staff Software Engineer (L6)',
      preparationTime: 'Ongoing Architecture Practice',
      selectionRounds: [
        { roundNumber: 1, title: 'System Design Interview (HLD)', duration: '60 Minutes', type: 'Architectural Design', details: 'Design a global metrics aggregation pipeline handling 100M events/sec.', keyTips: 'Start with requirement clarification and back-of-the-envelope estimation.' }
      ],
      strategyAdvice: ['Never jump straight into drawing boxes. Understand the exact access patterns first.']
    },
    interviewExperiences: [
      {
        id: 'exp-gs-1',
        title: 'Google Staff Software Engineer Assessment',
        company: 'Google',
        role: 'Staff Software Engineer',
        date: 'July 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Hard',
        overallRating: '5.0',
        summary: 'High-level system design and leadership evaluation focused on technical vision and scalability.',
        rounds: [{ name: 'Round 1: Global Metrics System Design', description: 'Time-series database partitioning and alerting SLA.', outcome: 'Passed' }],
        keyTakeaways: 'Senior rounds demand clarity on failure modes.'
      }
    ]
  },
  {
    id: 'person-12',
    name: 'Harini Venkatesh',
    role: 'Software Engineer',
    company: 'Microsoft',
    companyLogo: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=80&auto=format&fit=crop&q=80',
    college: 'SSN College of Engineering',
    degree: 'B.Tech in Information Technology',
    gradYear: '2020 - 2024',
    cgpa: '9.05 / 10 CGPA',
    location: 'Bangalore, India',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'Azure', 'C#', 'Tailwind CSS', 'Redux'],
    skillsByCategory: {
      languages: ['TypeScript', 'JavaScript', 'C#', 'SQL', 'C++'],
      frameworks: ['React', 'Next.js', 'Node.js', 'Express', 'GraphQL'],
      cloudAndDevOps: ['Azure', 'Git', 'GitHub Actions', 'Webpack'],
      fundamentals: ['Data Structures & Algorithms', 'Frontend Performance Optimization', 'State Management', 'Web Accessibility (a11y)']
    },
    bio: 'Ex-intern, now full-time at Microsoft Teams. Mentor for women in tech initiatives and off-campus hiring.',
    about: 'I am a Software Engineer at Microsoft working on Microsoft Teams real-time chat and rich meeting experiences. I previously interned at Microsoft for 6 months before converting to a full-time SDE role.',
    experienceLevel: '1-2 Years',
    experienceYears: 2,
    availableForGuidance: true,
    guidanceCount: 33,
    guidanceTopics: ['Microsoft Internship to Full-Time Conversion Playbook', 'Women in Tech Scholarship & Off-Campus Opportunities', 'React & TypeScript Modern UI Development'],
    mentorshipStats: { responseRate: '100%', avgResponseTime: '< 18 hours', studentsGuided: 33, rating: 5.0 },
    addedDate: '2026-08-26',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&auto=format&fit=crop&q=80',
    socials: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    education: [
      { institution: 'SSN College of Engineering', degree: 'B.Tech in Information Technology', duration: '2020 - 2024', cgpa: '9.05 / 10 CGPA', honors: 'Department Gold Medalist, Lead of GDSC', coursework: ['Data Structures & Algorithms', 'Web Development', 'Object-Oriented Design'] }
    ],
    certifications: [
      { name: 'Microsoft Certified: Azure Fundamentals (AZ-900)', issuer: 'Microsoft', issueDate: 'Mar 2023', credentialId: 'MS-AZ900-48201', verificationUrl: 'https://learn.microsoft.com' }
    ],
    projects: [
      {
        title: 'Accessible Virtual Classroom & Video Hub',
        description: 'Built a WebRTC-based virtual classroom with live automated closed captions, screen sharing, and screen-reader accessibility.',
        highlights: ['Full WCAG 2.1 AAA compliance with high-contrast color mode.', 'Integrated real-time chat with end-to-end encryption.'],
        techStack: ['React', 'TypeScript', 'WebRTC', 'Node.js', 'Socket.io', 'Tailwind CSS'],
        githubUrl: 'https://github.com',
        liveUrl: 'https://demo-accessclass.io'
      }
    ],
    careerJourney: [
      { stage: 'College & Intern Prep', duration: '2020 - 2023', title: 'GDSC Lead & Frontend Specialization', description: 'Organized workshops for 500+ students and secured Microsoft Summer Internship.', status: 'completed', keyAchievement: 'Secured Microsoft Internship.' },
      { stage: 'Current Role', duration: 'Jul 2024 - Present', title: 'Software Engineer @ Microsoft', description: 'Engineering resilient collaboration experiences on Microsoft Teams.', status: 'current', keyAchievement: 'Delivered meeting chat canvas.' }
    ],
    placementJourney: {
      targetCompany: 'Microsoft',
      targetRole: 'Software Engineer',
      preparationTime: '6 Months',
      selectionRounds: [
        { roundNumber: 1, title: 'Codility Assessment', duration: '90 Minutes', type: '3 Algorithmic Challenges', details: 'Array manipulation and Tree traversals.', keyTips: 'Test edge cases with empty arrays.' }
      ],
      strategyAdvice: ['Consistency beats cramming: solve 2-3 problems every single day.']
    },
    interviewExperiences: [
      {
        id: 'exp-ms-harini-1',
        title: 'Microsoft On-Campus Placement Drive 2023',
        company: 'Microsoft',
        role: 'Software Engineer',
        date: 'October 2023',
        verdict: 'Selected / Offer Extended',
        difficulty: 'Medium-Hard',
        overallRating: '5.0',
        summary: 'Great interview experience with helpful interviewers assessing problem solving, clean code, and UI design thinking.',
        rounds: [{ name: 'Round 1: Codility Assessment', description: '3 problems on Trees, Binary Search, and String Manipulation.', outcome: 'Passed' }],
        keyTakeaways: 'Microsoft values code readability, variable naming, and consideration for accessibility.'
      }
    ]
  }
];

const allPeople = [...basePeople, ...additionalPeople];
const output = 'export const mockPeople = ' + JSON.stringify(allPeople, null, 2) + ';\n';
fs.writeFileSync('src/data/mockPeople.js', output, 'utf8');
console.log('Successfully wrote ' + allPeople.length + ' mock people into src/data/mockPeople.js');

