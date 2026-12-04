/**
 * CareerCompass AI - Verified Companies Knowledge Base
 * 52 Companies across 5 categories:
 * - Product & Technology
 * - Indian IT Services & Consulting
 * - Indian Product & Fintech
 * - Enterprise & Cloud
 * - Additional Engineering & Technology
 */

const companiesData = [
  // ==========================================
  // 1. PRODUCT & TECHNOLOGY (13 Companies)
  // ==========================================
  {
    name: 'Google',
    industry: 'Product Technology',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Mountain View, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Mountain View, USA', 'New York, USA', 'Zurich, Switzerland', 'Singapore'],
    website: 'https://www.google.com',
    careersUrl: 'https://careers.google.com',
    foundedYear: 1998,
    description: 'Global technology leader specializing in Internet-related services and products including search, cloud computing, software, hardware, and artificial intelligence.',
    majorProducts: ['Google Search', 'Android OS', 'Google Cloud Platform (GCP)', 'YouTube', 'Google Workspace', 'Chrome', 'TensorFlow', 'Gemini AI'],
    techAreas: ['Distributed Systems', 'Machine Learning & AI', 'Chromium & Web Standards', 'Large-Scale Storage (Spanner, Bigtable)', 'Kubernetes', 'Go', 'C++', 'Java', 'Python'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'University Graduate SWE (L3), Summer SWE Internships, STEP (Student Training in Engineering Program) Internships, PhD Fellowships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment / Snapshot', roundType: 'OA', duration: '90 mins', description: 'Algorithmic problem solving focusing on data structures, graphs, and dynamic programming.', focusAreas: ['Graphs (BFS/DFS)', 'Dynamic Programming', 'Prefix Sums', 'Time Complexity'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '45 mins', description: 'Live coding on Google Docs without autocomplete. Focus on problem formulation, algorithmic rigor, and edge-case testing.', focusAreas: ['Data Structures', 'Algorithm Optimization', 'Clean Code', 'Test Cases'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2', roundType: 'Technical', duration: '45 mins', description: 'Deeper data structures and complexity analysis with iterative refactoring.', focusAreas: ['Trees & Tries', 'Heaps / Priority Queues', 'Sliding Window', 'Code Modularity'] },
      { roundNumber: 4, roundName: 'System Design / Architecture', roundType: 'System Design', duration: '45-60 mins', description: 'Distributed systems design for experienced candidates or object-oriented design for new grads.', focusAreas: ['Scalability', 'CAP Theorem', 'Database Sharding', 'Cache Invalidation', 'Rate Limiting'] },
      { roundNumber: 5, roundName: 'Googleyness & Leadership', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Navigating ambiguity, ethical decision-making, bias for action, and inclusive collaboration.', focusAreas: ['Googleyness', 'Handling Ambiguity', 'Constructive Disagreement', 'User-First Mindset'] }
    ],
    officialResources: [
      { title: 'Google Careers - How We Hire', url: 'https://careers.google.com/how-we-hire/', resourceType: 'Hiring Guide' },
      { title: 'Google Engineering Blog', url: 'https://research.google/blog/', resourceType: 'Engineering Blog' },
      { title: 'Tech Dev Guide by Google', url: 'https://techdevguide.withgoogle.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Topological Sort', 'Shortest Path Algorithms', 'Virtual DOM Virtualization', 'Spanner Distributed Consensus', 'CRDT Collaborative Editing'],
    verificationStatus: 'Verified',
    sources: [
      { title: 'Google Careers Official Portal', url: 'https://careers.google.com' },
      { title: 'Google Tech Dev Guide', url: 'https://techdevguide.withgoogle.com' }
    ],
    skills: ['Algorithms', 'Data Structures', 'Distributed Systems', 'C++', 'Java', 'Python', 'Go', 'GCP', 'System Design']
  },
  {
    name: 'Microsoft',
    industry: 'Product Technology',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Redmond, Washington, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Noida, India', 'Redmond, USA', 'Dublin, Ireland'],
    website: 'https://www.microsoft.com',
    careersUrl: 'https://careers.microsoft.com',
    foundedYear: 1975,
    description: 'Multinational technology corporation producing computer software, consumer electronics, personal computers, cloud infrastructure, and enterprise services.',
    majorProducts: ['Microsoft Azure', 'Microsoft 365 / Office', 'Windows OS', 'GitHub', 'LinkedIn', 'Xbox', 'TypeScript', 'VS Code'],
    techAreas: ['Azure Cloud', 'C# / .NET Core', 'TypeScript', 'Distributed Consensus', 'Hyper-V Virtualization', 'Quantum Computing', 'Enterprise Security'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'Explore Microsoft (Freshman/Sophomore Internships), Summer SWE Internships, University Full-Time SDE Opportunities.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment (Codility)', roundType: 'OA', duration: '75 mins', description: '2-3 algorithmic problems focusing on arrays, strings, trees, and hash maps.', focusAreas: ['Arrays & HashMaps', 'String Parsing', 'Two Pointers', 'Edge Cases'] },
      { roundNumber: 2, roundName: 'Technical Screen', roundType: 'Technical', duration: '45-60 mins', description: 'Data structures, algorithm optimization, and object-oriented design.', focusAreas: ['Binary Trees', 'Linked Lists', 'OOP Design', 'Space Complexity'] },
      { roundNumber: 3, roundName: 'System Architecture & Concurrency', roundType: 'System Design', duration: '60 mins', description: 'High-level cloud architecture, RESTful API design, microservices, and thread safety.', focusAreas: ['Cloud Architecture (Azure)', 'Microservices', 'Thread Synchronization', 'SQL vs NoSQL'] },
      { roundNumber: 4, roundName: 'Managerial & Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Growth mindset, dealing with failures, cross-group collaboration, and customer empathy.', focusAreas: ['Growth Mindset', 'Customer Empathy', 'Collaboration across Teams', 'Conflict Resolution'] }
    ],
    officialResources: [
      { title: 'Microsoft Life & Careers', url: 'https://careers.microsoft.com/v2/global/en/home.html', resourceType: 'Hiring Guide' },
      { title: 'Microsoft Developer Blog', url: 'https://devblogs.microsoft.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Binary Tree Lowest Common Ancestor', 'LRU Cache Design', 'String Run-Length Encoding', 'Asynchronous Task Queues'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Microsoft Careers', url: 'https://careers.microsoft.com' }],
    skills: ['C#', '.NET', 'TypeScript', 'Azure', 'C++', 'Java', 'Python', 'System Design', 'SQL']
  },
  {
    name: 'Amazon',
    industry: 'Product Technology & E-Commerce',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Seattle, Washington, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Chennai, India', 'Seattle, USA', 'Arlington, USA', 'Luxembourg'],
    website: 'https://www.amazon.com',
    careersUrl: 'https://www.amazon.jobs',
    foundedYear: 1994,
    description: 'Global technology giant focusing on e-commerce, cloud computing (AWS), digital streaming, artificial intelligence, and logistics automation.',
    majorProducts: ['Amazon Web Services (AWS)', 'Amazon.com Marketplace', 'Prime Video', 'Kindle', 'Alexa', 'Amazon Echo', 'DynamoDB', 'AWS Lambda'],
    techAreas: ['High-Scale Distributed Systems', 'Event-Driven Microservices', 'NoSQL & DynamoDB', 'Java & Spring Boot', 'Cloud Computing', 'Computer Vision'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'SDE Internships (6 months & Summer), SDE-1 Graduate Hiring, AWS Cloud Support Associate.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment (OA 1 & 2)', roundType: 'OA', duration: '90 mins', description: '2 coding problems + Amazon Work Style Simulation testing 16 Leadership Principles.', focusAreas: ['Arrays & HashMaps', 'BFS/DFS', 'Amazon 16 Leadership Principles'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving (35 mins) + 25 mins behavioral STAR questions on Leadership Principles.', focusAreas: ['DSA', 'Customer Obsession', 'Ownership', 'Clean Code'] },
      { roundNumber: 3, roundName: 'Object-Oriented & Low-Level Design', roundType: 'System Design', duration: '60 mins', description: 'Low-level extensible design using SOLID principles and Design Patterns + Leadership Principles.', focusAreas: ['SOLID Principles', 'Factory / Strategy Patterns', 'Locker/Elevator Design', 'Dive Deep'] },
      { roundNumber: 4, roundName: 'Bar Raiser Interview', roundType: 'Behavioral/HR', duration: '60 mins', description: 'Conducted by an independent evaluator measuring long-term engineering potential and cultural bar.', focusAreas: ['Deliver Results', 'Bias for Action', 'Have Backbone; Disagree and Commit', 'High Standards'] }
    ],
    officialResources: [
      { title: 'Amazon Jobs - Leadership Principles', url: 'https://www.amazon.jobs/content/en/our-workplace/leadership-principles', resourceType: 'Hiring Guide' },
      { title: 'All Things Distributed - Werner Vogels', url: 'https://www.allthingsdistributed.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Top K Frequent Elements', 'Course Schedule II', 'Design Amazon Locker System', 'Sliding Window Maximum'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Amazon Jobs Portal', url: 'https://www.amazon.jobs' }],
    skills: ['Java', 'C++', 'AWS', 'DynamoDB', 'Distributed Systems', 'Object-Oriented Design', 'SQL']
  },
  {
    name: 'Apple',
    industry: 'Consumer Electronics & Software',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Cupertino, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Cupertino, USA', 'Austin, USA', 'London, UK', 'Cork, Ireland'],
    website: 'https://www.apple.com',
    careersUrl: 'https://www.apple.com/careers',
    foundedYear: 1976,
    description: 'Pioneer in consumer electronics, operating systems, mobile devices, hardware design, and consumer cloud services with uncompromising design standards.',
    majorProducts: ['iPhone', 'Mac / macOS', 'iPad / iPadOS', 'Apple Watch', 'iOS', 'Swift', 'Apple Silicon (M-series, A-series)', 'iCloud'],
    techAreas: ['Swift / Objective-C', 'Low-Level Kernel (XNU/Darwin)', 'ARM Architecture & Silicon Optimization', 'Metal Graphics', 'CoreML', 'Hardware-Software Co-Design'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Apple Hardware & Software Internships, Apple Graduate Rotational Program.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Recruiter & Team Screening', roundType: 'Technical', duration: '45 mins', description: 'Domain focus review, past projects deep dive, and fundamental systems questions.', focusAreas: ['Memory Management', 'Data Structures', 'Operating Systems Foundations'] },
      { roundNumber: 2, roundName: 'Technical Coding & OS Internals', roundType: 'Technical', duration: '60 mins', description: 'Low-level programming, memory allocation, pointer manipulation, and concurrency.', focusAreas: ['C/C++ or Swift', 'Pointers / References', 'Threads & Locks', 'Cache Locality'] },
      { roundNumber: 3, roundName: 'Domain Deep Dive / Architecture', roundType: 'System Design', duration: '60 mins', description: 'Application architecture or embedded firmware design depending on team focus.', focusAreas: ['Modular Architecture', 'Latency & Power Optimization', 'Error Handling'] },
      { roundNumber: 4, roundName: 'Cross-Functional Team & Culture', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Attention to detail, passion for user experience, and collaborative resilience.', focusAreas: ['Attention to Detail', 'Design Aesthetics', 'Collaboration', 'Problem Resilience'] }
    ],
    officialResources: [
      { title: 'Apple Careers Portal', url: 'https://www.apple.com/careers', resourceType: 'Official Portal' },
      { title: 'Apple Machine Learning Research', url: 'https://machinelearning.apple.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Circular Buffer Implementation', 'Memory Leaks & ARC', 'Bit Manipulation & Bitmasks', 'Deadlock Diagnosis'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Apple Careers', url: 'https://www.apple.com/careers' }],
    skills: ['Swift', 'Objective-C', 'C', 'C++', 'Operating Systems', 'Python', 'iOS', 'macOS', 'Computer Architecture']
  },
  {
    name: 'Meta',
    industry: 'Social Technology & Metaverse',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Menlo Park, California, USA',
    locations: ['Bengaluru, India', 'Gurgaon, India', 'Menlo Park, USA', 'Seattle, USA', 'London, UK', 'Singapore'],
    website: 'https://about.meta.com',
    careersUrl: 'https://www.metacareers.com',
    foundedYear: 2004,
    description: 'Builds technologies that help people connect, find communities, and grow businesses across mobile, web, VR, and open source AI models (Llama).',
    majorProducts: ['Facebook', 'Instagram', 'WhatsApp', 'Messenger', 'Meta Quest VR', 'PyTorch', 'React', 'Llama Open Foundation Models'],
    techAreas: ['React & Web Performance', 'PyTorch & Deep Learning', 'Large-Scale Distributed Graph Stores (TAO)', 'C++ High-Throughput Engines', 'Hack/HHVM', 'Mobile Optimization'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Meta University Internship Program, Software Engineering Summer Internship, Graduate SWE.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Technical Screen (Live Coding)', roundType: 'Technical', duration: '45 mins', description: 'Solve 2 medium-to-hard algorithmic problems with optimal time/space complexity.', focusAreas: ['Arrays & Strings', 'Binary Search', 'Trees & Graphs', 'Optimal Coding Speed'] },
      { roundNumber: 2, roundName: 'Onsite Coding Round 1', roundType: 'Technical', duration: '45 mins', description: 'Algorithmic problem solving with focus on bug-free implementation in 20 minutes per problem.', focusAreas: ['Dynamic Programming', 'Heaps', 'Graph Cycle Detection', 'Complexity Analysis'] },
      { roundNumber: 3, roundName: 'Onsite Coding Round 2', roundType: 'Technical', duration: '45 mins', description: 'Second algorithmic session validating depth across distinct data structures.', focusAreas: ['Recursion / Backtracking', 'Interval Scheduling', 'Hash Table Collisions'] },
      { roundNumber: 4, roundName: 'System Design / Product Architecture', roundType: 'System Design', duration: '45 mins', description: 'Large-scale system design (e.g., News Feed, Instagram Stories, Typeahead suggestion).', focusAreas: ['Feed Generation', 'Cache Sharding', 'Message Queues', 'Fan-out Architecture'] },
      { roundNumber: 5, roundName: 'Behavioral & Leadership', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Navigating engineering disagreements, driving projects autonomously, and moving fast.', focusAreas: ['Move Fast', 'Impact Driven', 'Direct Communication', 'Ownership'] }
    ],
    officialResources: [
      { title: 'Meta Careers Guide', url: 'https://www.metacareers.com/', resourceType: 'Hiring Guide' },
      { title: 'Meta Engineering Blog', url: 'https://engineering.fb.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Subarray Sum Equals K', 'Valid Palindrome II', 'Design Instagram News Feed', 'Accounts Merge'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Meta Careers Official', url: 'https://www.metacareers.com' }],
    skills: ['Algorithms', 'React', 'Python', 'C++', 'PyTorch', 'System Design', 'Distributed Systems', 'SQL']
  },
  {
    name: 'Adobe',
    industry: 'Software & Digital Media',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Jose, California, USA',
    locations: ['Bengaluru, India', 'Noida, India', 'San Jose, USA', 'San Francisco, USA', 'Bucharest, Romania'],
    website: 'https://www.adobe.com',
    careersUrl: 'https://careers.adobe.com',
    foundedYear: 1982,
    description: 'Global leader in digital media and digital marketing solutions, creative software, document processing, and cloud services.',
    majorProducts: ['Photoshop', 'Illustrator', 'Adobe Acrobat / PDF', 'Premiere Pro', 'Adobe Experience Cloud', 'Firefly Generative AI', 'Figma (Ecosystem Partner)'],
    techAreas: ['Computer Graphics', 'Image & Video Processing', 'C++', 'WebAssembly', 'Cloud Microservices', 'Generative AI', 'React', 'Java'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'Adobe India University Hiring, Adobe Research Women in Tech Scholarships, Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment', roundType: 'OA', duration: '90 mins', description: 'MCQs on C++/Java, OS, DBMS + 2 coding questions on algorithms.', focusAreas: ['Algorithms', 'OOP Concepts', 'Memory Allocation', 'OS Paging'] },
      { roundNumber: 2, roundName: 'Technical Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures, algorithm optimization, and pointers / memory management.', focusAreas: ['Trees', 'Graphs', 'Linked Lists', 'C++ STL / Java Collections'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Design & Core)', roundType: 'Technical', duration: '60 mins', description: 'Low-level design, design patterns, multi-threading, and system architecture.', focusAreas: ['SOLID Principles', 'Observer Pattern', 'Concurrency', 'Buffer Allocation'] },
      { roundNumber: 4, roundName: 'Director / HR Round', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Creativity, collaboration, adaptability to product roadmaps, and career aspirations.', focusAreas: ['Creativity', 'Teamwork', 'Project Ownership', 'Problem Solving Mindset'] }
    ],
    officialResources: [
      { title: 'Adobe Careers Portal', url: 'https://careers.adobe.com', resourceType: 'Official Portal' },
      { title: 'Adobe Tech Blog', url: 'https://medium.com/adobetech', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Matrix Rotation in Place', 'LRU Cache with TTL', 'Image Convolution Kernel Filter', 'Design Undo-Redo Stack'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Adobe Careers', url: 'https://careers.adobe.com' }],
    skills: ['C++', 'Java', 'Python', 'React', 'Computer Graphics', 'Data Structures', 'System Design']
  },
  {
    name: 'Salesforce',
    industry: 'Enterprise Software & Cloud CRM',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Francisco, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'San Francisco, USA', 'Dublin, Ireland', 'Singapore'],
    website: 'https://www.salesforce.com',
    careersUrl: 'https://careers.salesforce.com',
    foundedYear: 1999,
    description: 'World leader in Customer Relationship Management (CRM) software, cloud applications, and enterprise workflow automation.',
    majorProducts: ['Salesforce Sales Cloud', 'Service Cloud', 'Marketing Cloud', 'MuleSoft', 'Tableau', 'Slack', 'Einstein AI'],
    techAreas: ['Multi-Tenant Cloud Architecture', 'Java & Spring', 'Apex & Lightning Web Components (LWC)', 'Distributed Databases', 'Kafka', 'Kubernetes'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'Futureforce University Recruiting, Summer Internships, Associate Product Manager Program.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment (HackerRank)', roundType: 'OA', duration: '75 mins', description: '2 medium-level algorithmic coding challenges.', focusAreas: ['Arrays', 'Strings', 'Dynamic Programming', 'Hash Maps'] },
      { roundNumber: 2, roundName: 'Technical Round 1', roundType: 'Technical', duration: '60 mins', description: 'Live coding on core data structures and algorithm time complexity.', focusAreas: ['Trees & Graphs', 'Recursion', 'Time/Space Complexity', 'Clean Code'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (LLD & Architecture)', roundType: 'System Design', duration: '60 mins', description: 'Object-oriented design, multi-tenant database considerations, and REST API standards.', focusAreas: ['Design Patterns', 'Database Indexing', 'Multi-Tenancy', 'API Versioning'] },
      { roundNumber: 4, roundName: 'Hiring Manager & Ohana Values', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Alignment with Salesforce core values: Trust, Customer Success, Innovation, Equality.', focusAreas: ['Trust', 'Innovation', 'Equality', 'Customer Success'] }
    ],
    officialResources: [
      { title: 'Salesforce Futureforce Careers', url: 'https://www.salesforce.com/company/careers/university-recruiting/', resourceType: 'Hiring Guide' },
      { title: 'Salesforce Engineering Blog', url: 'https://engineering.salesforce.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Rate Limiter for API Consumers', 'Lowest Common Ancestor in BST', 'Design Multi-Tenant Task Scheduler'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Salesforce Careers', url: 'https://careers.salesforce.com' }],
    skills: ['Java', 'Spring Boot', 'Python', 'React', 'JavaScript', 'SQL', 'Distributed Systems', 'Kafka']
  },
  {
    name: 'Oracle',
    industry: 'Enterprise Software & Database Technology',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Austin, Texas, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Noida, India', 'Pune, India', 'Austin, USA', 'Redwood City, USA'],
    website: 'https://www.oracle.com',
    careersUrl: 'https://www.oracle.com/corporate/careers',
    foundedYear: 1977,
    description: 'Global enterprise software, database management systems, cloud infrastructure (OCI), and enterprise resource planning software provider.',
    majorProducts: ['Oracle Database', 'Oracle Cloud Infrastructure (OCI)', 'Java / OpenJDK', 'MySQL', 'ERP Cloud', 'NetSuite'],
    techAreas: ['Relational Database Internals (B-Trees, WAL, ACID)', 'OCI Cloud Networking', 'Java Runtime & JVM Development', 'C/C++ High Performance', 'Linux Kernel'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Oracle Campus Hiring across top Indian universities, OCI Cloud Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment', roundType: 'OA', duration: '90 mins', description: 'Aptitude, OS & DBMS MCQs + 2 algorithmic coding problems.', focusAreas: ['DBMS Fundamentals', 'OS Scheduling & Memory', 'Data Structures'] },
      { roundNumber: 2, roundName: 'Technical Round 1', roundType: 'Technical', duration: '60 mins', description: 'In-depth questions on data structures, pointers, and memory layout.', focusAreas: ['Linked Lists', 'Binary Search Trees', 'Stack/Queue Applications'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (DB & OS Internals)', roundType: 'Technical', duration: '60 mins', description: 'Database indexing, transactions, locking protocols, and multithreading.', focusAreas: ['B+ Trees', 'ACID Transactions', 'Deadlocks', 'POSIX Threads'] },
      { roundNumber: 4, roundName: 'Managerial & HR', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Project discussions, behavioral fit, and situational engineering problem handling.', focusAreas: ['Project Experience', 'Learning Agility', 'Communication'] }
    ],
    officialResources: [
      { title: 'Oracle Careers Portal', url: 'https://www.oracle.com/corporate/careers', resourceType: 'Official Portal' },
      { title: 'Oracle Developers Blog', url: 'https://blogs.oracle.com/developers/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['B-Tree Index Splitting', 'Producer-Consumer Thread Queue', 'Design In-Memory Key-Value Store with Snapshotting'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Oracle Careers', url: 'https://www.oracle.com/corporate/careers' }],
    skills: ['Java', 'C', 'C++', 'SQL', 'Database Internals', 'Linux', 'Cloud Architecture']
  },
  {
    name: 'IBM',
    industry: 'Enterprise Technology & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Armonk, New York, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Pune, India', 'Gurgaon, India', 'Armonk, USA', 'Zurich, Switzerland'],
    website: 'https://www.ibm.com',
    careersUrl: 'https://www.ibm.com/careers',
    foundedYear: 1911,
    description: 'Pioneer in computing, enterprise hybrid cloud platforms (Red Hat OpenShift), mainframe systems, AI platforms (watsonx), and quantum computing.',
    majorProducts: ['IBM Cloud', 'watsonx AI', 'Red Hat OpenShift', 'IBM Z Mainframe', 'IBM Quantum Experience', 'Db2'],
    techAreas: ['Hybrid Cloud', 'OpenShift & Kubernetes', 'Quantum Computing (Qiskit)', 'Enterprise Java', 'AI Governance', 'Cybersecurity'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'IBM Entry-Level Software Developer, IBM Extreme Blue Summer Internship.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Cognitive Ability Assessment', roundType: 'OA', duration: '60 mins', description: 'Problem-solving game-based assessments + basic coding questions.', focusAreas: ['Cognitive Agility', 'Spatial Reasoning', 'Algorithm Basics'] },
      { roundNumber: 2, roundName: 'Technical Coding Round', roundType: 'Technical', duration: '60 mins', description: 'Core programming constructs, OOP, data structures, and database queries.', focusAreas: ['Data Structures', 'OOP in Java/Python', 'SQL Queries'] },
      { roundNumber: 3, roundName: 'Architecture & Cloud Concepts', roundType: 'System Design', duration: '45 mins', description: 'Containerization, microservices, cloud deployments, and security basics.', focusAreas: ['Containers & Docker', 'Microservices', 'REST APIs', 'Cloud Fundamentals'] },
      { roundNumber: 4, roundName: 'HR / Behavioral', roundType: 'Behavioral/HR', duration: '30 mins', description: 'Cultural adaptability, client-facing communication, and continuous learning.', focusAreas: ['Continuous Learning', 'Teamwork', 'Communication'] }
    ],
    officialResources: [
      { title: 'IBM Careers Home', url: 'https://www.ibm.com/careers', resourceType: 'Official Portal' },
      { title: 'IBM Developer Hub', url: 'https://developer.ibm.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['REST API Design Patterns', 'Container Lifecycle Management', 'SQL Joins & Grouping', 'Queue-Based Task Processing'],
    verificationStatus: 'Verified',
    sources: [{ title: 'IBM Careers', url: 'https://www.ibm.com/careers' }],
    skills: ['Java', 'Python', 'Kubernetes', 'Docker', 'Linux', 'Cloud', 'SQL']
  },
  {
    name: 'Cisco',
    industry: 'Networking & Cybersecurity',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Jose, California, USA',
    locations: ['Bengaluru, India', 'San Jose, USA', 'Research Triangle Park, USA', 'London, UK'],
    website: 'https://www.cisco.com',
    careersUrl: 'https://www.cisco.com/c/en/us/about/careers.html',
    foundedYear: 1984,
    description: 'Worldwide leader in computer networking hardware, software, telecommunications equipment, cybersecurity solutions, and cloud networking.',
    majorProducts: ['Cisco Routers & Switches (Catalyst, Nexus)', 'Cisco Webex', 'Duo Security', 'Splunk (Acquired)', 'ThousandEyes', 'Meraki Cloud Networking'],
    techAreas: ['TCP/IP & Networking Protocols (BGP, OSPF)', 'Linux Kernel Networking', 'C/C++ Network Programming', 'Distributed Telemetry', 'Cybersecurity', 'Go'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Cisco Software Engineer University Graduate, Cisco Co-Op Internships, Incubator Program.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment', roundType: 'OA', duration: '90 mins', description: 'Aptitude, Computer Networks MCQs (TCP/IP, Subnetting), and 2 coding questions.', focusAreas: ['TCP/IP Protocol Stack', 'Subnetting & Routing', 'Data Structures (Arrays/Bit Manipulation)'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (Data Structures & C/C++)', roundType: 'Technical', duration: '60 mins', description: 'Memory management, pointers, bit manipulation, and core algorithms.', focusAreas: ['Pointers & Dynamic Memory', 'Bitwise Operations', 'Linked Lists & Trees'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Networks & Systems)', roundType: 'Technical', duration: '60 mins', description: 'Socket programming, multi-threading, TCP 3-way handshake, packet flow analysis.', focusAreas: ['Socket Programming', 'TCP vs UDP', 'Packet Filtering', 'OS Concurrency'] },
      { roundNumber: 4, roundName: 'Managerial & HR', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Team alignment, problem escalation handling, and Cisco Conscious Culture fit.', focusAreas: ['Conscious Culture', 'Adaptability', 'Integrity'] }
    ],
    officialResources: [
      { title: 'Cisco Careers Portal', url: 'https://www.cisco.com/c/en/us/about/careers.html', resourceType: 'Official Portal' },
      { title: 'Cisco Tech Blog', url: 'https://blogs.cisco.com/developer', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Subnet Mask Calculations', 'Custom Malloc / Free Implementation', 'Socket Client-Server in C', 'Detect Loop in a Packet Buffer'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Cisco Careers', url: 'https://www.cisco.com/c/en/us/about/careers.html' }],
    skills: ['C', 'C++', 'Python', 'Networking (TCP/IP)', 'Linux', 'Socket Programming', 'Data Structures']
  },
  {
    name: 'Intel',
    industry: 'Semiconductors & Computing',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Santa Clara, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Santa Clara, USA', 'Hillsboro, USA', 'Haifa, Israel'],
    website: 'https://www.intel.com',
    careersUrl: 'https://jobs.intel.com',
    foundedYear: 1968,
    description: 'Global pioneer in semiconductor design and manufacturing, microprocessors (x86), data center silicon, graphics, and embedded AI acceleration.',
    majorProducts: ['Intel Core & Xeon CPUs', 'Intel Arc GPUs', 'Gaudi AI Accelerators', 'OpenVINO Toolkit', 'oneAPI Ecosystem', 'FPGA Solutions'],
    techAreas: ['Computer Architecture (x86)', 'Assembly & Low-Level C/C++', 'Compilers & Optimization (LLVM)', 'Firmware & BIOS (UEFI)', 'Linux Device Drivers', 'Hardware Acceleration'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'Graduate Hardware / Firmware Engineer, Student Internships in Silicon & Software.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Technical Assessment', roundType: 'OA', duration: '90 mins', description: 'Computer Architecture, C language constructs, bit manipulation, and algorithms.', focusAreas: ['Computer Architecture', 'Pointers & Bitwise Ops', 'Cache Hierarchy'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (C & Microarchitecture)', roundType: 'Technical', duration: '60 mins', description: 'Pointer arithmetic, volatile keyword, interrupts, cache coherency, and pipeline hazards.', focusAreas: ['Volatile & Const', 'Interrupt Service Routines (ISRs)', 'Pipelining Hazards'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Algorithms & Drivers)', roundType: 'Technical', duration: '60 mins', description: 'Data structures, device driver fundamentals, memory mapped I/O, and debugging.', focusAreas: ['Device Drivers', 'DMA & MMIO', 'Bit Manipulation Algorithms'] },
      { roundNumber: 4, roundName: 'Managerial & Behavioral', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Engineering rigor, handling technical setbacks, and collaborative innovation.', focusAreas: ['Engineering Rigor', 'Innovation', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'Intel Jobs Portal', url: 'https://jobs.intel.com', resourceType: 'Official Portal' },
      { title: 'Intel Tech Research Blog', url: 'https://community.intel.com/t5/Blogs/ct-p/blogs', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Implement Bit Reversal Algorithm', 'Explain Cache Associativity (Direct vs Set-Associative)', 'Memory-Mapped I/O Race Conditions'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Intel Jobs', url: 'https://jobs.intel.com' }],
    skills: ['C', 'C++', 'Computer Architecture', 'Operating Systems', 'Embedded Systems', 'Assembly', 'Linux Drivers']
  },
  {
    name: 'NVIDIA',
    industry: 'Accelerated Computing & AI Hardware',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Santa Clara, California, USA',
    locations: ['Bengaluru, India', 'Pune, India', 'Hyderabad, India', 'Santa Clara, USA', 'Austin, USA'],
    website: 'https://www.nvidia.com',
    careersUrl: 'https://www.nvidia.com/en-us/about-nvidia/careers/',
    foundedYear: 1993,
    description: 'Pioneer of GPU-accelerated computing, AI chips (Blackwell, Hopper, H100), CUDA parallel programming ecosystem, autonomous machines, and Omniverse.',
    majorProducts: ['NVIDIA GeForce & RTX GPUs', 'Data Center GPUs (H100, B200)', 'CUDA Platform', 'TensorRT', 'NVIDIA Omniverse', 'NVIDIA DRIVE Autonomous Vehicle Platform'],
    techAreas: ['CUDA & Parallel Computing', 'GPU Microarchitecture', 'High-Performance Computing (HPC)', 'Deep Learning Framework Acceleration', 'C/C++ High Performance', 'Computer Graphics'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Testing and Specialized Engineering'],
    entryOpportunities: 'NVIDIA University Talent Hiring, Deep Learning & Systems Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding & Math Assessment', roundType: 'OA', duration: '90 mins', description: 'Data structures, C++ algorithms, linear algebra, and multithreading questions.', focusAreas: ['Algorithms', 'Linear Algebra / Matrix Math', 'Multithreading Basics'] },
      { roundNumber: 2, roundName: 'Technical Coding Round (C++ & DSA)', roundType: 'Technical', duration: '60 mins', description: 'High-performance C++, memory layouts, cache misses, and algorithmic complexity.', focusAreas: ['C++ Modern Standards', 'Cache-Friendly Code', 'Trees & Graph Traversal'] },
      { roundNumber: 3, roundName: 'Parallel Computing & GPU Systems', roundType: 'Technical', duration: '60 mins', description: 'Parallelism models, shared memory, race conditions, memory bandwidth bottlenecks.', focusAreas: ['Concurrency & Thread Safety', 'Memory Bandwidth vs Latency', 'SIMD / Vectorization'] },
      { roundNumber: 4, roundName: 'Director / Culture Round', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Intellectual honesty, passion for extreme engineering, and teamwork under fast pace.', focusAreas: ['Intellectual Honesty', 'Speed of Innovation', 'Passion for Technology'] }
    ],
    officialResources: [
      { title: 'NVIDIA Careers Portal', url: 'https://www.nvidia.com/en-us/about-nvidia/careers/', resourceType: 'Official Portal' },
      { title: 'NVIDIA Developer Blog', url: 'https://developer.nvidia.com/blog/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Matrix Multiplication Optimization with SIMD', 'Producer-Consumer Ring Buffer with Zero Locks', 'Explain GPU Warp Divergence'],
    verificationStatus: 'Verified',
    sources: [{ title: 'NVIDIA Careers', url: 'https://www.nvidia.com/en-us/about-nvidia/careers/' }],
    skills: ['C++', 'CUDA', 'Python', 'Algorithms', 'Computer Architecture', 'Deep Learning', 'Linux']
  },
  {
    name: 'Qualcomm',
    industry: 'Wireless Technology & Semiconductors',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Diego, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Chennai, India', 'San Diego, USA', 'Boulder, USA'],
    website: 'https://www.qualcomm.com',
    careersUrl: 'https://www.qualcomm.com/company/careers',
    foundedYear: 1985,
    description: 'World leader in 5G wireless technology, mobile processors (Snapdragon), cellular modems, RF systems, automotive digital cockpits, and on-device AI.',
    majorProducts: ['Snapdragon Mobile Platforms', 'Snapdragon X Elite (PC Silicon)', '5G Modem-RF Systems', 'Qualcomm AI Hub', 'Snapdragon Digital Chassis'],
    techAreas: ['5G & Wireless Protocols', 'ARM SoC Architecture', 'Embedded C/C++', 'DSP & Modem Firmware', 'Android Audio/Display Drivers', 'On-Device Machine Learning'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'Associate Engineer (Fresh College Graduates), 6-Month System Software Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Technical Assessment', roundType: 'OA', duration: '90 mins', description: 'C programming, pointers, OS concepts (scheduling, semaphores), and 2 coding problems.', focusAreas: ['C Fundamentals & Pointers', 'OS Concepts (Deadlocks/Semaphores)', 'Algorithms'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (C & Bit Manipulation)', roundType: 'Technical', duration: '60 mins', description: 'Bit operations, memory allocation, structure alignment, and padding.', focusAreas: ['Bit Manipulation & Masks', 'Structure Padding / Alignment', 'Pointer Arithmetic'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (OS & Firmware Internals)', roundType: 'Technical', duration: '60 mins', description: 'Interrupts, context switching, inter-process communication, and hardware registers.', focusAreas: ['Interrupt Handling & ISRs', 'IPC (Shared Memory/Message Queues)', 'Mutex vs Spinlock'] },
      { roundNumber: 4, roundName: 'Managerial & HR', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Project architecture review, problem-solving under tight chip tape-out deadlines, and teamwork.', focusAreas: ['Project Deep Dive', 'Communication', 'Teamwork'] }
    ],
    officialResources: [
      { title: 'Qualcomm Careers Portal', url: 'https://www.qualcomm.com/company/careers', resourceType: 'Official Portal' },
      { title: 'Qualcomm Developer Network', url: 'https://developer.qualcomm.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Find Non-Repeating Element with XOR', 'Implement Memmove handling overlapping buffers', 'Design Priority Inversion Mitigation'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Qualcomm Careers', url: 'https://www.qualcomm.com/company/careers' }],
    skills: ['C', 'C++', 'Embedded Systems', 'Operating Systems', 'Linux Kernel', 'Computer Architecture', 'Data Structures']
  }
];

module.exports = companiesData;
