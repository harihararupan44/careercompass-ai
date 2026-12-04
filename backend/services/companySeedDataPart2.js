/**
 * CareerCompass AI - Verified Companies Knowledge Base (Part 2)
 * Categories:
 * - Indian IT Services & Consulting (10 Companies)
 * - Indian Product & Fintech (10 Companies)
 */

const companiesPart2 = [
  // ==========================================
  // 2. INDIAN IT SERVICES & CONSULTING (10 Companies)
  // ==========================================
  {
    name: 'TCS',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Mumbai, Maharashtra, India',
    locations: ['Mumbai, India', 'Bengaluru, India', 'Chennai, India', 'Hyderabad, India', 'Pune, India', 'Kolkata, India', 'London, UK', 'New York, USA'],
    website: 'https://www.tcs.com',
    careersUrl: 'https://www.tcs.com/careers',
    foundedYear: 1968,
    description: 'India largest IT services, consulting, and business solutions organization, operating in 55 countries as part of the Tata Group.',
    majorProducts: ['TCS BaNCS (Core Banking)', 'TCS iON (Digital Assessment Platform)', 'Ignio (Cognitive Automation)', 'Quartz Blockchain'],
    techAreas: ['Enterprise Java & Spring', '.NET Ecosystem', 'Cloud Migration (AWS/Azure/GCP)', 'Mainframe Modernization', 'Data Engineering', 'Cybersecurity'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'TCS National Qualifier Test (NQT) - Ninja (₹3.36 LPA), Digital (₹7.0-7.5 LPA), and Prime (₹9.0-11.5 LPA) cadences.',
    interviewStages: [
      { roundNumber: 1, roundName: 'TCS NQT National Online Test', roundType: 'OA', duration: '120 mins', description: 'Cognitive skills (Numerical, Verbal, Reasoning) + Advanced Coding (2 problems in C/C++/Java/Python).', focusAreas: ['Quantitative Aptitude', 'Reasoning', 'Arrays & Strings', 'Number Theory Algorithms'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '45 mins', description: 'Core CS fundamentals (OOP, DBMS, OS, Computer Networks), project architecture review, and live coding.', focusAreas: ['OOP Principles (Java/C++)', 'SQL Queries (Joins, Indexing)', 'Project Code Walkthrough', 'Data Structures'] },
      { roundNumber: 3, roundName: 'Managerial Round', roundType: 'Technical', duration: '30 mins', description: 'Situational judgment, teamwork under deadlines, and consultative problem-solving scenarios.', focusAreas: ['Situational Scenarios', 'Client Communication', 'Adaptability to New Tech'] },
      { roundNumber: 4, roundName: 'HR Round', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Relocation willingness, shift flexibility, background verification readiness, and communication skills.', focusAreas: ['Tata Code of Conduct', 'Willingness to Relocate', 'Long-Term Career Goals'] }
    ],
    officialResources: [
      { title: 'TCS NextStep & NQT Portal', url: 'https://www.tcs.com/careers/india/tcs-national-qualifier-test', resourceType: 'Hiring Guide' },
      { title: 'TCS Perspectives Research', url: 'https://www.tcs.com/insights', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Second Largest Element in Array', 'SQL Inner vs Left Join with NULL Handling', 'Method Overriding vs Overloading in Java', 'Deadlock Detection in OS'],
    verificationStatus: 'Verified',
    sources: [{ title: 'TCS Careers Portal', url: 'https://www.tcs.com/careers' }],
    skills: ['Java', 'SQL', 'Python', 'C++', 'DBMS', 'OOP', 'HTML/CSS', 'Data Structures']
  },
  {
    name: 'Infosys',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Pune, India', 'Hyderabad, India', 'Chennai, India', 'Mysuru, India', 'Plano, USA', 'Frankfurt, Germany'],
    website: 'https://www.infosys.com',
    careersUrl: 'https://www.infosys.com/careers.html',
    foundedYear: 1981,
    description: 'Global leader in next-generation digital services and consulting, enabling clients across 56 countries to navigate their digital transformation with Cloud Cobalt and Topaz AI.',
    majorProducts: ['Finacle (Digital Banking)', 'Infosys Cobalt (Cloud Services)', 'Infosys Topaz (Generative AI Suite)', 'Wingspan Learning Platform'],
    techAreas: ['Full Stack Java & Spring Boot', 'Angular & React', 'Microservices Architecture', 'Data Analytics & Snowflake', 'Cloud Migrations', 'DevOps Automation'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'HackWithInfy (Coding Competition), InfyTQ Certification, Systems Engineer (SE: ₹3.6 LPA), Specialist Programmer (SP: ₹9.5 LPA), Digital Specialist Engineer (DSE: ₹6.25 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Qualifier / HackWithInfy', roundType: 'OA', duration: '100 mins', description: '3 algorithmic coding questions of progressive difficulty (Arrays, Greedy, Dynamic Programming).', focusAreas: ['Dynamic Programming', 'Greedy Algorithms', 'Trees & Graphs', 'String Processing'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '45-60 mins', description: 'Data structures, database schema design, normalization, Java/Python concepts, and web fundamentals.', focusAreas: ['DSA Optimization', 'Database Normalization', 'REST API Concepts', 'Multithreading in Java'] },
      { roundNumber: 3, roundName: 'Behavioral & HR Round', roundType: 'Behavioral/HR', duration: '25 mins', description: 'Problem-solving mindset, Mysuru training readiness, team collaboration, and cultural alignment.', focusAreas: ['Willingness to Learn', 'Team Collaboration', 'Continuous Training Mindset'] }
    ],
    officialResources: [
      { title: 'Infosys Springboard Learning Portal', url: 'https://infyspringboard.onwingspan.com/', resourceType: 'Practice Portal' },
      { title: 'Infosys Careers Portal', url: 'https://www.infosys.com/careers.html', resourceType: 'Hiring Guide' }
    ],
    reportedTopics: ['Longest Substring Without Repeating Characters', 'Explain Normalization 1NF to BCNF', 'Difference between Primary Key and Unique Key', 'Spring Boot Bean Lifecycle'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Infosys Careers', url: 'https://www.infosys.com/careers.html' }],
    skills: ['Java', 'Spring Boot', 'Python', 'SQL', 'DBMS', 'Algorithms', 'Web Technologies']
  },
  {
    name: 'Wipro',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Pune, India', 'Chennai, India', 'Kolkata, India', 'East Brunswick, USA'],
    website: 'https://www.wipro.com',
    careersUrl: 'https://careers.wipro.com',
    foundedYear: 1945,
    description: 'Leading global information technology, consulting, and business process services company with over 240,000 employees worldwide.',
    majorProducts: ['Wipro ai360', 'Wipro FullStride Cloud Services', 'Wipro Holmes AI Platform', 'VirtuSync'],
    techAreas: ['Enterprise Java & .NET', 'Cloud Native Development', 'SAP & Oracle ERP Solutions', 'Cybersecurity & IAM', 'Full Stack Web'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Wipro Elite National Talent Hunt (Project Engineer: ₹3.5 LPA), Turbo (₹6.5 LPA), Star (₹10+ LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Wipro Elite National Talent Hunt Test', roundType: 'OA', duration: '128 mins', description: 'Aptitude test, written English communication, and 2 hands-on coding questions.', focusAreas: ['Quantitative Aptitude', 'Written Communication Test', 'Basic Data Structures Coding'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '35 mins', description: 'OOP concepts, DBMS, basic data structures (Linked Lists, Stacks), and project explanations.', focusAreas: ['OOP Concepts', 'SQL Queries', 'Project Architecture', 'C/C++/Java Basics'] },
      { roundNumber: 3, roundName: 'HR Interview', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Flexibility with job roles and client locations, communication skills, and agreement terms.', focusAreas: ['Communication Skills', 'Flexibility', 'Values & Ethics'] }
    ],
    officialResources: [
      { title: 'Wipro Careers Hub', url: 'https://careers.wipro.com', resourceType: 'Official Portal' },
      { title: 'Wipro Insights Blog', url: 'https://www.wipro.com/insights/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Palindrome String Check', 'Check Armstrong Number', 'Explain Inheritance with Code Example', 'Difference between Process and Thread'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Wipro Careers', url: 'https://careers.wipro.com' }],
    skills: ['Java', 'C++', 'Python', 'SQL', 'OOP', 'HTML/CSS', 'Data Structures Basics']
  },
  {
    name: 'HCLTech',
    industry: 'IT Services & Product Engineering',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Noida, Uttar Pradesh, India',
    locations: ['Noida, India', 'Chennai, India', 'Bengaluru, India', 'Hyderabad, India', 'Pune, India', 'Sunnyvale, USA'],
    website: 'https://www.hcltech.com',
    careersUrl: 'https://www.hcltech.com/careers',
    foundedYear: 1976,
    description: 'Global technology company home to over 220,000 people across 60 countries, delivering industry-leading capabilities in digital, engineering, and cloud.',
    majorProducts: ['HCLSoftware Suites (Commerce, Digital Experience, AppScan, BigFix)', 'DRYiCE Cognitive Operations', 'Cloud Smart Services'],
    techAreas: ['Product Engineering', 'AppSec & Cybersecurity (AppScan)', 'Endpoint Management (BigFix)', 'Embedded Systems & Telecom', 'Enterprise Cloud Migration'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'HCL First Careers Graduate Program, HCL TechBee (Early Career Program), Engineer Trainee (₹3.5 - ₹7.0 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Aptitude & Coding Test', roundType: 'OA', duration: '90 mins', description: 'Aptitude questions (Quant, Logical, Verbal) + technical domain MCQs + 2 coding questions.', focusAreas: ['Logical Reasoning', 'C/Java Syntax', 'String and Array Manipulation'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '40 mins', description: 'Object-Oriented Programming, DBMS queries, Operating Systems, and final year projects.', focusAreas: ['OOP Principles', 'SQL Group By and Aggregate Functions', 'Project Deep Dive'] },
      { roundNumber: 3, roundName: 'HR Round', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Location preference, adaptability, shifts, and corporate readiness.', focusAreas: ['Location Flexibility', 'Culture Fit', 'Communication'] }
    ],
    officialResources: [
      { title: 'HCLTech Careers Portal', url: 'https://www.hcltech.com/careers', resourceType: 'Official Portal' },
      { title: 'HCLTech Innovation Lab', url: 'https://www.hcltech.com/innovation', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Reverse a Linked List', 'SQL Query for Second Highest Salary', 'Polymorphism Types in C++/Java', 'Exception Handling Hierarchy'],
    verificationStatus: 'Verified',
    sources: [{ title: 'HCLTech Careers', url: 'https://www.hcltech.com/careers' }],
    skills: ['C++', 'Java', 'Python', 'SQL', 'Networking', 'Operating Systems', 'Cybersecurity Basics']
  },
  {
    name: 'Cognizant',
    industry: 'IT Services & Digital Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Teaneck, New Jersey, USA',
    locations: ['Chennai, India', 'Bengaluru, India', 'Hyderabad, India', 'Pune, India', 'Kolkata, India', 'Teaneck, USA'],
    website: 'https://www.cognizant.com',
    careersUrl: 'https://careers.cognizant.com',
    foundedYear: 1994,
    description: 'Leading global professional services company transforming clients business, operating, and technology models for the digital era.',
    majorProducts: ['Cognizant Neuro (AI Engine)', 'TriZetto Healthcare Products', 'Ocean Digital Engineering', 'Cognizant Cloud Migrate'],
    techAreas: ['Healthcare IT Platforms', 'Full Stack Java & React', 'Salesforce & Cloud Integration', 'Data Engineering & PowerBI', 'QA Automation (Selenium)'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'Cognizant GenC (₹4.0 LPA), GenC Elevate (₹4.25 LPA), GenC Next (₹6.75 LPA), GenC Pro (₹9.0+ LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Cognizant GenC National Assessment (Superset)', roundType: 'OA', duration: '100 mins', description: 'Aptitude, Domain MCQs, and 2 algorithmic coding questions.', focusAreas: ['Analytical Reasoning', 'Array Traversal', 'Hash Maps', 'Time Complexity'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '45 mins', description: 'Problem-solving live code, database design, OOP, and explanation of college projects.', focusAreas: ['Clean Coding in Java/Python', 'SQL Joins & Grouping', 'REST APIs', 'Project Architecture'] },
      { roundNumber: 3, roundName: 'HR / Behavioral Interview', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Interpersonal skills, willingness to relocate to Pan-India delivery centers, and shift flexibility.', focusAreas: ['Communication', 'Delivery Flexibility', 'Long-Term Commitment'] }
    ],
    officialResources: [
      { title: 'Cognizant Careers Portal', url: 'https://careers.cognizant.com', resourceType: 'Official Portal' },
      { title: 'Cognizant Digital Perspectives', url: 'https://www.cognizant.com/us/en/perspectives', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Binary Search on Sorted Array', 'Explain Abstraction with Real-World Scenario', 'SQL Query for Counting Duplicates', 'CSS Flexbox vs Grid'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Cognizant Careers', url: 'https://careers.cognizant.com' }],
    skills: ['Java', 'Python', 'SQL', 'React', 'Data Structures', 'DBMS', 'OOP']
  },
  {
    name: 'Accenture',
    industry: 'Management & Technology Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Dublin, Ireland',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Mumbai, India', 'Gurgaon, India', 'Pune, India', 'Dublin, Ireland', 'New York, USA'],
    website: 'https://www.accenture.com',
    careersUrl: 'https://www.accenture.com/in-en/careers',
    foundedYear: 1989,
    description: 'Leading global professional services company providing consulting, digital, technology, and operations services to 91 of the Fortune Global 100.',
    majorProducts: ['myConcerto Cloud Solution', 'SynOps Intelligent Operations', 'Accenture AI Foundation', 'Accenture Interactive Solutions'],
    techAreas: ['Enterprise Cloud Transformation (AWS, Azure, GCP)', 'SAP S/4HANA & Salesforce', 'Enterprise Java / Spring', 'Automation & AI', 'Cybersecurity'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Business and Product', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Associate Software Engineer (ASE: ₹4.5 LPA), Advanced Associate Software Engineer (AASE: ₹6.5 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Cognitive & Technical Assessment', roundType: 'OA', duration: '90 mins', description: '90 questions testing critical reasoning, abstract reasoning, pseudocode analysis, and cloud/security basics.', focusAreas: ['Pseudocode Tracing', 'Cloud & Security Basics', 'Data Interpretation'] },
      { roundNumber: 2, roundName: 'Coding Assessment', roundType: 'OA', duration: '45 mins', description: '2 hands-on coding questions to be solved in C, C++, Java, or Python.', focusAreas: ['Arrays & Strings', 'Mathematical Logic', 'Standard Libraries'] },
      { roundNumber: 3, roundName: 'Communication Assessment', roundType: 'OA', duration: '20 mins', description: 'Automated voice assessment measuring pronunciation, fluency, sentence construction, and listening.', focusAreas: ['Spoken English Fluency', 'Listening Comprehension', 'Sentence Mastery'] },
      { roundNumber: 4, roundName: 'Interview Round (Technical + HR)', roundType: 'Behavioral/HR', duration: '35 mins', description: 'Combined evaluation of resume projects, technical foundations, and consultative problem solving.', focusAreas: ['Resume Project Explanation', 'Consultative Mindset', 'Adaptability & Communication'] }
    ],
    officialResources: [
      { title: 'Accenture India Careers', url: 'https://www.accenture.com/in-en/careers', resourceType: 'Official Portal' },
      { title: 'Accenture Technology Vision Blog', url: 'https://www.accenture.com/us-en/insights/technology-innovation', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Bitwise Operation Optimization', 'Calculate Matrix Determinant or Transformation', 'Explain ACID Properties in Relational Databases', 'Pseudocode Debugging'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Accenture Careers', url: 'https://www.accenture.com/in-en/careers' }],
    skills: ['Java', 'Python', 'C++', 'SQL', 'Cloud Fundamentals', 'Data Structures', 'Communication']
  },
  {
    name: 'Capgemini',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Paris, France',
    locations: ['Mumbai, India', 'Bengaluru, India', 'Pune, India', 'Hyderabad, India', 'Chennai, India', 'Paris, France'],
    website: 'https://www.capgemini.com',
    careersUrl: 'https://www.capgemini.com/careers/',
    foundedYear: 1967,
    description: 'Global leader in partnering with companies to transform and manage their business by harnessing the power of technology with over 350,000 team members.',
    majorProducts: ['Capgemini Engineering (Altran)', 'Cloud Native Solutions', '890 by Capgemini (Data Platform)', 'Applied Innovation Exchanges'],
    techAreas: ['Industrial Engineering & Embedded Systems', 'Cloud & Microservices Architecture', 'Enterprise SAP & Java', 'Data Science & BI', 'Telecom 5G Infrastructure'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Exceller Graduate Hiring Program (Senior Analyst: ₹4.25 LPA, Differential Hiring: ₹7.5 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment (CoCubes)', roundType: 'OA', duration: '120 mins', description: 'Pseudocode, English essay writing, game-based aptitude, and behavioral profiling.', focusAreas: ['Pseudocode Execution', 'Essay Writing', 'Aptitude & Logical Reasoning'] },
      { roundNumber: 2, roundName: 'Technical Coding Round', roundType: 'Technical', duration: '45 mins', description: 'Hands-on coding challenges for candidates clearing the foundational assessment cutoffs.', focusAreas: ['String Manipulation', 'Array Searching & Sorting', 'Time Complexity'] },
      { roundNumber: 3, roundName: 'Technical + HR Interview', roundType: 'Technical', duration: '30-40 mins', description: 'OOP, DBMS, college projects, and situational teamwork questions.', focusAreas: ['OOP Concepts (Polymorphism, Inheritance)', 'Database Schema Design', 'Team Collaboration'] }
    ],
    officialResources: [
      { title: 'Capgemini Careers Portal', url: 'https://www.capgemini.com/careers/', resourceType: 'Official Portal' },
      { title: 'Capgemini Research Institute', url: 'https://www.capgemini.com/research/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Predict Output of Recursive C Program', 'Find Missing Number in Arithmetic Progression', 'Difference between Primary Key and Foreign Key'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Capgemini Careers', url: 'https://www.capgemini.com/careers/' }],
    skills: ['Java', 'C++', 'Python', 'SQL', 'Pseudocode', 'DBMS', 'Data Structures']
  },
  {
    name: 'Tech Mahindra',
    industry: 'IT Services & Telecom Solutions',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Pune, Maharashtra, India',
    locations: ['Pune, India', 'Hyderabad, India', 'Bengaluru, India', 'Chennai, India', 'Noida, India', 'Dallas, USA'],
    website: 'https://www.techmahindra.com',
    careersUrl: 'https://careers.techmahindra.com',
    foundedYear: 1986,
    description: 'Leading provider of digital transformation, consulting, and business re-engineering services, specializing in telecommunications and enterprise 5G networks.',
    majorProducts: ['netOps.ai (Network Automation)', 'Bluefield AI Automation', 'Makers Lab (R&D Incubator)', 'K2 Analytics Suite'],
    techAreas: ['5G Telecom Network Architecture', 'Enterprise Java / Spring', 'Cloud Infrastructure', 'Cybersecurity', 'RPA Automation'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Campus Associate Software Engineer (₹3.5 LPA - ₹5.5 LPA), Telecom Systems Trainee.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment (Aptitude & Essay)', roundType: 'OA', duration: '90 mins', description: 'Quantitative, logical reasoning, verbal ability, and computer fundamentals MCQs.', focusAreas: ['Quantitative Aptitude', 'Technical MCQs (C/C++/Java)', 'Written Essay'] },
      { roundNumber: 2, roundName: 'Technical Coding Assessment', roundType: 'Technical', duration: '45 mins', description: '2 programming problems focusing on arrays, strings, and searching.', focusAreas: ['Arrays & Strings', 'Searching & Sorting Algorithms'] },
      { roundNumber: 3, roundName: 'Technical + HR Interview', roundType: 'Technical', duration: '30 mins', description: 'Core CS fundamentals, project review, situational communication, and shift adaptability.', focusAreas: ['Core CS Subjects', 'Project Walkthrough', 'Communication Skills'] }
    ],
    officialResources: [
      { title: 'Tech Mahindra Careers', url: 'https://careers.techmahindra.com', resourceType: 'Official Portal' },
      { title: 'Tech Mahindra Makers Lab', url: 'https://www.techmahindra.com/en-in/innovation/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Check if Two Strings are Anagrams', 'Explain OSI 7-Layer Model', 'Difference between Call by Value and Call by Reference'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Tech Mahindra Careers', url: 'https://careers.techmahindra.com' }],
    skills: ['Java', 'C++', 'Networking', 'SQL', 'DBMS', 'Python', 'Operating Systems']
  },
  {
    name: 'LTIMindtree',
    industry: 'IT Services & Digital Solutions',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Mumbai, Maharashtra, India',
    locations: ['Mumbai, India', 'Bengaluru, India', 'Pune, India', 'Chennai, India', 'Hyderabad, India', 'Edison, USA'],
    website: 'https://www.ltimindtree.com',
    careersUrl: 'https://www.ltimindtree.com/careers/',
    foundedYear: 1996,
    description: 'Global technology consulting and digital solutions company that enables enterprises across industries to reimagine business models and accelerate digital growth.',
    majorProducts: ['Canvas by LTIMindtree', 'Infinity Cloud Platform', 'Fosfor (Decision Intelligence Suite)', 'Syncordis'],
    techAreas: ['Cloud Native Architecture', 'Full Stack JavaScript & Java', 'Data Engineering & Snowflake', 'Banking Solutions (Temenos)', 'Microservices'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Graduate Engineer Trainee (GET: ₹4.0 LPA), Differential Track (₹6.5 - ₹8.0 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment', roundType: 'OA', duration: '90 mins', description: 'Aptitude, technical domain questions, and 2 hands-on coding challenges.', focusAreas: ['Quantitative & Logical Aptitude', 'Array Processing', 'String Algorithms'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '40 mins', description: 'Programming fundamentals (Java/C++/Python), DBMS indexing, and web development basics.', focusAreas: ['OOP Principles', 'SQL Queries (Joins, Aggregates)', 'Project Architecture'] },
      { roundNumber: 3, roundName: 'HR Round', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Communication, location adaptability, and cultural alignment with LTIMindtree values.', focusAreas: ['Interpersonal Skills', 'Cultural Fit', 'Career Aspirations'] }
    ],
    officialResources: [
      { title: 'LTIMindtree Careers Portal', url: 'https://www.ltimindtree.com/careers/', resourceType: 'Official Portal' },
      { title: 'LTIMindtree Insights Hub', url: 'https://www.ltimindtree.com/insights/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Find Frequency of Characters in a String', 'Explain SQL Triggers and Stored Procedures', 'Differences between Abstract Class and Interface in Java'],
    verificationStatus: 'Verified',
    sources: [{ title: 'LTIMindtree Careers', url: 'https://www.ltimindtree.com/careers/' }],
    skills: ['Java', 'SQL', 'Python', 'React', 'Data Structures', 'Cloud Fundamentals']
  },
  {
    name: 'Zoho',
    industry: 'SaaS & Enterprise Business Applications',
    companySize: 'Enterprise',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Chennai, Tamil Nadu, India',
    locations: ['Chennai, India', 'Tenkasi, India', 'Bengaluru, India', 'Pleasanton, USA', 'Austin, USA'],
    website: 'https://www.zoho.com',
    careersUrl: 'https://www.zoho.com/careers/',
    foundedYear: 1996,
    description: 'Bootstrapped global software powerhouse providing over 55+ integrated cloud applications for CRM, finance, HR, workplace collaboration, and IT management.',
    majorProducts: ['Zoho CRM', 'Zoho Books', 'Zoho Creator', 'Zoho Workplace', 'ManageEngine ITOM Suite', 'Catalyst Serverless'],
    techAreas: ['High-Performance Java Backend', 'In-House Database & Storage Engines', 'Custom Operating Systems & Infrastructure', 'JavaScript/TypeScript Frontend', 'Data Privacy First Architecture'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'Software Developer (₹6.5 - ₹12.0 LPA), Technical Support Engineer, Quality Analyst, Zoho Schools of Learning.',
    interviewStages: [
      { roundNumber: 1, roundName: 'C Programming & Logic Round', roundType: 'OA', duration: '90 mins', description: 'Strict focus on C programming output prediction, recursion, pointers, and memory manipulation.', focusAreas: ['Pointers & Dynamic Memory in C', 'Recursion Output Prediction', 'Bit Manipulation', 'Looping Logic'] },
      { roundNumber: 2, roundName: 'Basic Programming Round (Live Coding)', roundType: 'Technical', duration: '90 mins', description: '5 algorithmic and pattern printing problems solved live on Zoho custom coding editor without using built-in library shortcuts.', focusAreas: ['Matrix Manipulations', 'String Parsing without built-in methods', 'Pattern Printing', 'Array Algorithms'] },
      { roundNumber: 3, roundName: 'Advanced Programming & Low-Level Design (LLD)', roundType: 'System Design', duration: '150 mins', description: 'Design and code a fully functioning console application (e.g., Railway Reservation, Flight Booking, Taxi Booking, Toll Management System).', focusAreas: ['Object-Oriented Design', 'State Management & Validation', 'Console Menus & Data Structures', 'Edge Case Handling'] },
      { roundNumber: 4, roundName: 'Technical HR & Project Review', roundType: 'Technical', duration: '45 mins', description: 'Code walkthrough of the LLD application, memory optimization, and candidate projects.', focusAreas: ['Code Optimization', 'Time & Space Complexity', 'Algorithmic Reasoning'] },
      { roundNumber: 5, roundName: 'General HR', roundType: 'Behavioral/HR', duration: '30 mins', description: 'Cultural fit, dedication to product craft, long-term stability, and problem-solving passion.', focusAreas: ['Dedication to Craft', 'Humility & Work Ethic', 'Long-Term Alignment'] }
    ],
    officialResources: [
      { title: 'Zoho Careers Portal', url: 'https://www.zoho.com/careers/', resourceType: 'Official Portal' },
      { title: 'Zoho Engineering Stories', url: 'https://www.zoho.com/blog/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Railway Reservation System in Java/C++', 'Print Cross Pattern in String', 'Evaluate Mathematical Expression without eval', 'Matrix Spiral Print'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Zoho Careers', url: 'https://www.zoho.com/careers/' }],
    skills: ['Java', 'C', 'C++', 'Object-Oriented Design', 'Data Structures', 'Low-Level Design (LLD)', 'Algorithms']
  },

  // ==========================================
  // 3. INDIAN PRODUCT & FINTECH (10 Companies)
  // ==========================================
  {
    name: 'Freshworks',
    industry: 'SaaS & Customer Engagement Software',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Mateo, California, USA / Chennai, India',
    locations: ['Chennai, India', 'Bengaluru, India', 'Hyderabad, India', 'San Mateo, USA'],
    website: 'https://www.freshworks.com',
    careersUrl: 'https://www.freshworks.com/company/careers/',
    foundedYear: 2010,
    description: 'Leading SaaS company creating intuitive customer and employee engagement software, including Freshdesk, Freshservice, and Freddy AI.',
    majorProducts: ['Freshdesk (Customer Support)', 'Freshservice (IT Service Management)', 'Freshsales (CRM)', 'Freddy AI Copilot'],
    techAreas: ['Ruby on Rails & Python', 'Java Microservices', 'React & Ember.js', 'AWS Cloud Infrastructure', 'Kafka', 'Elasticsearch'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'Freshworks Academy Graduate Hiring, Summer Engineering Internships (₹8.0 - ₹14.0 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: '2-3 algorithmic problems focusing on arrays, strings, and trees.', focusAreas: ['Arrays & HashMaps', 'Two Pointers', 'Binary Trees'] },
      { roundNumber: 2, roundName: 'Machine Coding / LLD Round', roundType: 'System Design', duration: '90 mins', description: 'Implement an end-to-end modular component or service applying clean OOP and design patterns.', focusAreas: ['Clean Code Principles', 'Low-Level Design Patterns', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'Technical Problem Solving', roundType: 'Technical', duration: '60 mins', description: 'Data structures, algorithm optimization, and API design trade-offs.', focusAreas: ['Trees & Graphs', 'Caching Strategies', 'REST API Standards'] },
      { roundNumber: 4, roundName: 'Culture & Leadership', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Customer love, craft pride, transparency, and collaborative ownership.', focusAreas: ['Customer Empathy', 'Craft Pride', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'Freshworks Careers Portal', url: 'https://www.freshworks.com/company/careers/', resourceType: 'Official Portal' },
      { title: 'Freshworks Engineering Blog', url: 'https://medium.com/freshworks-engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design In-Memory Key-Value Store with Transaction Support', 'Longest Common Subsequence', 'Design Rate Limiter for SaaS Tenants'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Freshworks Careers', url: 'https://www.freshworks.com/company/careers/' }],
    skills: ['Ruby on Rails', 'Java', 'Python', 'React', 'AWS', 'MySQL', 'Kafka', 'System Design']
  },
  {
    name: 'Razorpay',
    industry: 'Fintech & Payment Gateway',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Mumbai, India', 'Gurgaon, India'],
    website: 'https://razorpay.com',
    careersUrl: 'https://razorpay.com/jobs/',
    foundedYear: 2014,
    description: 'India premier fintech unicorn providing comprehensive payment gateway solutions, neo-banking (RazorpayX), corporate credit cards, and automated reconciliation for businesses.',
    majorProducts: ['Razorpay Payment Gateway', 'RazorpayX (Neo-banking)', 'Razorpay Capital', 'Thirdwatch (Fraud Detection)', 'POS Smart Terminals'],
    techAreas: ['Go / Golang & PHP', 'Distributed Transactions & 2PC', 'Event Sourcing & Kafka', 'PostgreSQL & TiDB', 'Kubernetes & Service Mesh', 'High Concurrency'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'SDE-1 Hiring (₹18 - ₹24 LPA), Campus Placement Drives, Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerEarth)', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, trees, and graph algorithms.', focusAreas: ['Graph Traversal', 'Dynamic Programming', 'Array Manipulation'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90 mins', description: 'Write production-ready, object-oriented code for a system (e.g., Payment Splitter, Splitwise, Rate Limiter) with working tests.', focusAreas: ['Extensible OOP Architecture', 'Separation of Concerns', 'Exception Handling', 'Concurrency'] },
      { roundNumber: 3, roundName: 'Data Structures & Algorithms', roundType: 'Technical', duration: '60 mins', description: 'Deep algorithmic problem solving with optimal time and space complexity.', focusAreas: ['Graphs', 'Heaps', 'Sliding Window', 'Memory Optimization'] },
      { roundNumber: 4, roundName: 'System Design & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'High-availability payment processing system with idempotency, database locks, and retry queues.', focusAreas: ['Idempotency Keys', 'Distributed Locks (Redis/Redlock)', 'Kafka Message Reliability', 'ACID Transactions'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Culture Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Ownership, customer obsession, navigating fintech regulatory compliance, and resilience.', focusAreas: ['Extreme Ownership', 'First Principles Thinking', 'Customer Obsession'] }
    ],
    officialResources: [
      { title: 'Razorpay Jobs Portal', url: 'https://razorpay.com/jobs/', resourceType: 'Official Portal' },
      { title: 'Razorpay Engineering Blog', url: 'https://engineering.razorpay.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Idempotent Payment Webhook Processor', 'Detect Cycle in Directed Graph', 'Design Distributed Rate Limiter with Sliding Window', 'Implement Thread-Safe Cache with Expiry'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Razorpay Careers', url: 'https://razorpay.com/jobs/' }],
    skills: ['Go', 'Java', 'PHP', 'Kafka', 'PostgreSQL', 'Redis', 'Distributed Systems', 'System Design']
  },
  {
    name: 'PhonePe',
    industry: 'Fintech & Digital Payments',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Pune, India', 'Mumbai, India'],
    website: 'https://www.phonepe.com',
    careersUrl: 'https://www.phonepe.com/careers/',
    foundedYear: 2015,
    description: 'India largest digital payments platform driving financial inclusion via UPI, merchant QR codes, micro-insurance, wealth management, and Indus Appstore.',
    majorProducts: ['PhonePe Consumer App', 'Merchant SmartSpeakers & QR Solutions', 'PhonePe PG', 'Share.Market (Stocks & Wealth)', 'Indus Appstore'],
    techAreas: ['High-Throughput Java / Dropwizard', 'Apache HBase & Cassandra', 'Kafka Distributed Messaging', 'Aerospike Cache', 'Zero-Downtime Multi-DC Architecture'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Software Engineer University Hiring (₹22 - ₹32 LPA), 6-Month Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: '3 hard algorithmic questions on graphs, heaps, and dynamic programming.', focusAreas: ['Graph Shortest Path', 'Priority Queues', 'Bitmask DP'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '120 mins', description: 'Design and implement a clean, extensible, testable software module in Java/Python (e.g., Flash Sale System, Ride Sharing App).', focusAreas: ['SOLID Principles', 'Thread Safety & Concurrency', 'Design Patterns', 'Executable Driver Code'] },
      { roundNumber: 3, roundName: 'Data Structures & Algorithms', roundType: 'Technical', duration: '60 mins', description: 'Rigorous algorithmic problem solving and time complexity proofs.', focusAreas: ['Binary Trees', 'Segment Trees', 'Interval Scheduling'] },
      { roundNumber: 4, roundName: 'High-Level Distributed System Design', roundType: 'System Design', duration: '60 mins', description: 'Design large-scale systems handling 100k+ transactions per second with 99.999% availability.', focusAreas: ['Distributed Transactions (Saga Pattern)', 'Event-Driven Microservices', 'NoSQL Data Modeling', 'Disaster Recovery'] },
      { roundNumber: 5, roundName: 'Cultural & Behavioral Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Handling high-stakes production outages, intellectual honesty, and engineering excellence.', focusAreas: ['First Principles Thinking', 'Ownership', 'Production Reliability'] }
    ],
    officialResources: [
      { title: 'PhonePe Careers Portal', url: 'https://www.phonepe.com/careers/', resourceType: 'Official Portal' },
      { title: 'PhonePe Tech Blog', url: 'https://medium.com/phonepe-tech', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design High-Throughput Flash Sale Inventory System', 'Implement In-Memory Notification Service with Priority Queues', 'Design UPI Transaction Router with Fallbacks'],
    verificationStatus: 'Verified',
    sources: [{ title: 'PhonePe Careers', url: 'https://www.phonepe.com/careers/' }],
    skills: ['Java', 'Distributed Systems', 'Kafka', 'Cassandra', 'System Design', 'Algorithms', 'High Concurrency']
  },
  {
    name: 'Paytm',
    industry: 'Fintech & Digital Payments',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Fintech',
    headquarters: 'Noida, Uttar Pradesh, India',
    locations: ['Noida, India', 'Bengaluru, India', 'Gurgaon, India', 'Mumbai, India'],
    website: 'https://paytm.com',
    careersUrl: 'https://paytm.com/careers/',
    foundedYear: 2010,
    description: 'Pioneer of mobile digital payments in India offering QR code payments, Soundbox, wallet services, ticketing, and merchant credit.',
    majorProducts: ['Paytm Soundbox', 'Paytm Wallet & UPI', 'Paytm POS Devices', 'Ticket Booking Platform'],
    techAreas: ['Java / Spring Boot', 'Node.js & Go', 'MySQL & Aerospike', 'Kafka Event Streaming', 'AWS & Hybrid Cloud'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Cloud and Infrastructure'],
    entryOpportunities: 'Software Engineer (₹9.0 - ₹16.0 LPA), Campus Hiring.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Test', roundType: 'OA', duration: '90 mins', description: '2-3 coding problems on arrays, strings, and trees.', focusAreas: ['Array Operations', 'Binary Search', 'Trees'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Live coding on core data structures and edge case analysis.', focusAreas: ['Linked Lists', 'Binary Trees', 'Time & Space Complexity'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (DB & Architecture)', roundType: 'Technical', duration: '60 mins', description: 'Database schema, ACID properties, multithreading, and REST APIs.', focusAreas: ['Database Indexing', 'Transactions', 'Multithreading in Java'] },
      { roundNumber: 4, roundName: 'HR & Managerial', roundType: 'Behavioral/HR', duration: '30 mins', description: 'Project ownership, handling high-pressure deadlines, and alignment with company priorities.', focusAreas: ['Ownership', 'Problem-Solving Mindset', 'Communication'] }
    ],
    officialResources: [
      { title: 'Paytm Careers Portal', url: 'https://paytm.com/careers/', resourceType: 'Official Portal' },
      { title: 'Paytm Tech Blog', url: 'https://medium.com/paytm-engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Find Kth Largest Element in an Array', 'Explain Sharding vs Replication in MySQL', 'Design Simple Wallet Transaction Model with Rollbacks'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Paytm Careers', url: 'https://paytm.com/careers/' }],
    skills: ['Java', 'Spring Boot', 'SQL', 'Node.js', 'Data Structures', 'Redis', 'Kafka']
  },
  {
    name: 'Flipkart',
    industry: 'E-Commerce & Technology',
    companySize: 'Enterprise',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Gurgaon, India', 'Hyderabad, India', 'Kolkata, India'],
    website: 'https://www.flipkart.com',
    careersUrl: 'https://www.flipkartcareers.com',
    foundedYear: 2007,
    description: 'India leading e-commerce marketplace marketplace, pioneer of Big Billion Days, Ekart logistics, Cleartrip, and Shopsy.',
    majorProducts: ['Flipkart Marketplace', 'Ekart Logistics', 'SuperCoins Rewards', 'Cleartrip (Travel)', 'Flipkart Grocery'],
    techAreas: ['High-Scale Java Services', 'HBase, Cassandra & MySQL', 'Kafka Event Streaming', 'Elasticsearch for Product Search', 'Data Science & Recommendation Systems'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Flipkart GRiD (Campus Flagship Hackathon), SDE-1 Hiring (₹18 - ₹26 LPA), Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, graphs, and binary trees.', focusAreas: ['Dynamic Programming', 'Graph Shortest Paths', 'Binary Search'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '120 mins', description: 'Code a working object-oriented application within 2 hours (e.g., E-Commerce Inventory Cart, Splitwise, Bowling Alley, Parking Lot).', focusAreas: ['Design Patterns (Strategy, Factory)', 'SOLID Principles', 'Modular Code Structure', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'Problem Solving & Data Structures', roundType: 'Technical', duration: '60 mins', description: 'Advanced algorithmic problem solving with strict space/time complexity bounds.', focusAreas: ['Heaps & Priority Queues', 'Trie Data Structure', 'Graph Topological Sort'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design high-scale e-commerce components (e.g., Flash Sale Checkout, Product Search Indexer, Order Fulfillment Pipeline).', focusAreas: ['Database Sharding', 'Message Queues (Kafka)', 'Distributed Caching (Redis)', 'Consistency Models'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Culture', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Flipkart values: Bias for Action, Customer First, Audacity, and Integrity.', focusAreas: ['Customer First', 'Audacity', 'Bias for Action', 'Ownership'] }
    ],
    officialResources: [
      { title: 'Flipkart Careers Portal', url: 'https://www.flipkartcareers.com', resourceType: 'Official Portal' },
      { title: 'Flipkart Engineering Tech Blog', url: 'https://tech.flipkart.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design E-Commerce Flash Sale System', 'Implement Trie for Search Auto-Complete', 'Course Schedule Topological Ordering', 'Design In-Memory File System'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Flipkart Careers', url: 'https://www.flipkartcareers.com' }],
    skills: ['Java', 'Algorithms', 'Data Structures', 'System Design', 'Low-Level Design (LLD)', 'Kafka', 'Distributed Systems']
  },
  {
    name: 'Swiggy',
    industry: 'On-Demand Delivery & Hyperlocal Logistics',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Gurgaon, India', 'Hyderabad, India'],
    website: 'https://www.swiggy.com',
    careersUrl: 'https://careers.swiggy.com',
    foundedYear: 2014,
    description: 'India leading on-demand convenience platform offering food delivery, Instamart quick commerce, Dineout, and Genie package delivery.',
    majorProducts: ['Swiggy Food Delivery App', 'Swiggy Instamart (10-minute quick commerce)', 'Swiggy One Membership', 'Dineout'],
    techAreas: ['Go / Golang Microservices', 'Java & Spring', 'Real-Time Geo-Spatial Routing (H3 Grid)', 'Kafka Event Streaming', 'AWS Microservices', 'Machine Learning Delivery ETA'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'SDE-1 Hiring (₹18 - ₹24 LPA), Campus Placement Drives, Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, graphs, and arrays.', focusAreas: ['Dynamic Programming', 'Graph BFS/DFS', 'Two Pointers'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90 mins', description: 'Design and implement an extensible object-oriented system with working tests (e.g., Delivery Fleet Dispatcher, Order Processing Engine).', focusAreas: ['SOLID Principles', 'Low-Level Design Patterns', 'Clean Architecture', 'Edge Cases'] },
      { roundNumber: 3, roundName: 'DSA & Algorithmic Problem Solving', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on code quality and complexity analysis.', focusAreas: ['Trees & Graphs', 'Priority Queues', 'Optimal Algorithm Design'] },
      { roundNumber: 4, roundName: 'System Design & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Hyperlocal delivery dispatch, real-time rider tracking, and peak lunch/dinner concurrency scaling.', focusAreas: ['Geo-spatial Indexing (Uber H3, S2)', 'WebSockets & Live Tracking', 'Kafka Distributed Streaming', 'High-Availability Caching'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Culture Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Customer obsession, bias for action, and navigating fast-paced consumer tech environments.', focusAreas: ['Customer First', 'Display Humility', 'Think Win-Win'] }
    ],
    officialResources: [
      { title: 'Swiggy Careers Portal', url: 'https://careers.swiggy.com', resourceType: 'Official Portal' },
      { title: 'Swiggy Bytes Tech Blog', url: 'https://bytes.swiggy.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Real-Time Driver Location Tracker', 'Find Shortest Delivery Path in Grid with Obstacles', 'Design Rate Limiter for Food Ordering APIs', 'Implement LRU Cache with Thread Safety'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Swiggy Careers', url: 'https://careers.swiggy.com' }],
    skills: ['Go', 'Java', 'Algorithms', 'System Design', 'Kafka', 'Redis', 'PostgreSQL', 'Microservices']
  },
  {
    name: 'Zomato',
    industry: 'Food Delivery & Quick Commerce',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Gurgaon, Haryana, India',
    locations: ['Gurgaon, India', 'Bengaluru, India', 'Hyderabad, India', 'Mumbai, India'],
    website: 'https://www.zomato.com',
    careersUrl: 'https://www.zomato.com/careers',
    foundedYear: 2008,
    description: 'Leading food services and quick commerce platform in India (Zomato, Blinkit, Hyperpure), connecting consumers, delivery partners, and restaurant ecosystems.',
    majorProducts: ['Zomato Food Delivery App', 'Blinkit (Quick Commerce)', 'Hyperpure (B2B Supplies)', 'Zomato Gold'],
    techAreas: ['Go, Python & Node.js', 'React Native & Kotlin/Swift', 'PostgreSQL, Redis & Aerospike', 'Kubernetes Cloud Microservices', 'Real-Time Dispatching'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'SDE-1 Hiring (₹18 - ₹25 LPA), Product & Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: 'Algorithmic problem solving and data structure optimization.', focusAreas: ['Arrays & HashMaps', 'Strings & Trees', 'Time Complexity'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Live coding on data structures, graphs, and dynamic programming.', focusAreas: ['Graph BFS/DFS', 'Binary Trees', 'Clean Code Implementation'] },
      { roundNumber: 3, roundName: 'Machine Coding / System Architecture', roundType: 'System Design', duration: '60 mins', description: 'Design restaurant catalog indexing, cart management, and order notification streaming.', focusAreas: ['Low-Level Design', 'System Architecture', 'Database Sharding', 'Redis Caching'] },
      { roundNumber: 4, roundName: 'Founder / Leadership & Culture', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Extreme ownership, speed of execution, first-principles thinking, and passion for consumer products.', focusAreas: ['Extreme Ownership', 'Speed of Execution', 'Customer Obsession'] }
    ],
    officialResources: [
      { title: 'Zomato Careers', url: 'https://www.zomato.com/careers', resourceType: 'Official Portal' },
      { title: 'Zomato Technology Blog', url: 'https://blog.zomato.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Delivery Fee Calculator Based on Surge & Distance', 'Word Break Problem', 'Design Real-Time Order Status Notification System'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Zomato Careers', url: 'https://www.zomato.com/careers' }],
    skills: ['Go', 'Python', 'Node.js', 'React Native', 'PostgreSQL', 'Redis', 'Algorithms', 'System Design']
  },
  {
    name: 'Meesho',
    industry: 'E-Commerce & Social Commerce',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India'],
    website: 'https://www.meesho.com',
    careersUrl: 'https://www.meesho.io/careers',
    foundedYear: 2015,
    description: 'Leading internet commerce platform democratizing e-commerce for Bharat with a 0% commission marketplace for small businesses.',
    majorProducts: ['Meesho Marketplace App', 'Valmo Logistics Platform', 'Meesho Seller Portal'],
    techAreas: ['High-Throughput Java & Go', 'Apache Kafka', 'MongoDB & MySQL Sharded Clusters', 'Spark & BigQuery Machine Learning', 'Microservices'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'SDE-1 Hiring (₹16 - ₹22 LPA), Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: '3 coding problems on arrays, binary search, and dynamic programming.', focusAreas: ['Binary Search', 'Sliding Window', 'Dynamic Programming'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90 mins', description: 'Low-level design and implementation of an extensible application within 90 minutes.', focusAreas: ['OOP Principles', 'Design Patterns', 'Working Driver Code'] },
      { roundNumber: 3, roundName: 'DSA & Algorithms', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on clean syntax and edge case handling.', focusAreas: ['Trees & Graphs', 'Priority Queues', 'Optimization'] },
      { roundNumber: 4, roundName: 'System Design & Scalability', roundType: 'System Design', duration: '60 mins', description: 'Design product feed for tier-2/3 users, distributed inventory, and push notifications.', focusAreas: ['High-Throughput Feeds', 'Kafka Event Streaming', 'Caching Strategies'] },
      { roundNumber: 5, roundName: 'Cultural Fit & Leadership', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Meesho values: User First, Think 10X, Act with Speed, Problem Solver Mindset.', focusAreas: ['User First', 'Think 10X', 'Speed of Execution'] }
    ],
    officialResources: [
      { title: 'Meesho Tech Careers', url: 'https://www.meesho.io/careers', resourceType: 'Official Portal' },
      { title: 'Meesho Tech Blog', url: 'https://medium.com/meesho-tech', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Notification Service with User Throttling', 'Top K Frequent Elements in Stream', 'Design Splitwise Clone with Minimum Cash Flow'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Meesho Careers', url: 'https://www.meesho.io/careers' }],
    skills: ['Java', 'Go', 'Kafka', 'System Design', 'Algorithms', 'MySQL', 'MongoDB', 'Microservices']
  },
  {
    name: 'CRED',
    industry: 'Fintech & Premium Lifestyle Rewards',
    companySize: 'Medium',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India'],
    website: 'https://cred.club',
    careersUrl: 'https://careers.cred.club',
    foundedYear: 2018,
    description: 'Members-only club that rewards creditworthy individuals with exclusive financial products, CRED Pay, CRED Flash, and CRED Garage.',
    majorProducts: ['CRED App', 'CRED Pay & Scan', 'CRED Garage (Vehicle Management)', 'CRED Cash (Lending)', 'CRED Store'],
    techAreas: ['Go / Golang Microservices', 'Apache Flink & Real-Time Event Processing', 'Kafka & ScyllaDB / Cassandra', 'React Native & Swift/Kotlin', 'Zero-Trust Security'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'Product Engineer / SDE-1 (₹20 - ₹30 LPA), Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: 'Challenging algorithmic questions on dynamic programming, trees, and graphs.', focusAreas: ['Dynamic Programming', 'Graph Theory', 'Data Structures'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90-120 mins', description: 'Build an object-oriented system with immaculate code design, SOLID principles, and clean design patterns.', focusAreas: ['Clean Code Craft', 'Design Patterns', 'Extensibility', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'Problem Solving & Systems Coding', roundType: 'Technical', duration: '60 mins', description: 'Algorithm analysis, concurrency, and real-time event pipeline problem solving.', focusAreas: ['Concurrency & Thread Safety', 'Heaps & Priority Queues', 'Optimization'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design financial ledger with double-entry accounting, real-time rewards engine, and high availability.', focusAreas: ['Double-Entry Bookkeeping Ledger', 'Distributed Consensus', 'Event-Driven Sagas', 'Kafka Streams'] },
      { roundNumber: 5, roundName: 'Cultural & Leadership Interview', roundType: 'Behavioral/HR', duration: '45 mins', description: 'High agency, obsession with UI/UX craftsmanship, intellectual honesty, and extreme ownership.', focusAreas: ['High Agency', 'Craftsmanship', 'Intellectual Honesty'] }
    ],
    officialResources: [
      { title: 'CRED Careers Hub', url: 'https://careers.cred.club', resourceType: 'Official Portal' },
      { title: 'CRED Engineering Blog', url: 'https://medium.com/cred-engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Double-Entry Accounting Ledger System', 'Implement Real-Time Gaming Leaderboard with Flink/Redis', 'Design Ride-Hailing Matching Algorithm with Concurrency'],
    verificationStatus: 'Verified',
    sources: [{ title: 'CRED Careers', url: 'https://careers.cred.club' }],
    skills: ['Go', 'Java', 'Distributed Systems', 'Kafka', 'ScyllaDB', 'System Design', 'Algorithms', 'High Agency']
  },
  {
    name: 'Groww',
    industry: 'Fintech & Investment Platform',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India'],
    website: 'https://groww.in',
    careersUrl: 'https://groww.in/careers',
    foundedYear: 2016,
    description: 'India premier investment and stockbroking platform with millions of active users investing in stocks, mutual funds, IPOs, futures & options, and UPI.',
    majorProducts: ['Groww Stocks Trading Platform', 'Mutual Funds Marketplace', 'Groww Pay UPI', 'Groww Credit'],
    techAreas: ['High-Concurrency Java / Spring Boot', 'Go High-Frequency Market Data Engine', 'PostgreSQL & ClickHouse for Financial Analytics', 'Kafka Event Streaming', 'React & React Native'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure'],
    entryOpportunities: 'SDE-1 Hiring (₹18 - ₹25 LPA), Graduate Off-Campus Drives, Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: '3 coding challenges on arrays, heaps, and dynamic programming.', focusAreas: ['Heap Data Structures', 'Two Pointers', 'Dynamic Programming'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90 mins', description: 'Design and code a working stock order matching engine or portfolio tracking service.', focusAreas: ['Order Matching Logic', 'OOP Principles', 'Thread Safety', 'Clean Structure'] },
      { roundNumber: 3, roundName: 'Data Structures & Algorithms', roundType: 'Technical', duration: '60 mins', description: 'Trees, graphs, sliding window, and algorithm space/time optimization.', focusAreas: ['Binary Search on Answer', 'Graph Algorithms', 'Complexity Proofs'] },
      { roundNumber: 4, roundName: 'System Design & High-Throughput Trading', roundType: 'System Design', duration: '60 mins', description: 'Design market data ticker broadcast system, order placement pipeline, and real-time portfolio valuation.', focusAreas: ['Market Data Tickers', 'WebSocket Broadcasts', 'ClickHouse Analytics', 'ACID Compliance'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Values', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Customer trust, financial accuracy, learning mindset, and working in high-growth fintech.', focusAreas: ['Customer Trust', 'Financial Accuracy', 'Ownership'] }
    ],
    officialResources: [
      { title: 'Groww Careers Portal', url: 'https://groww.in/careers', resourceType: 'Official Portal' },
      { title: 'Groww Engineering Tech Blog', url: 'https://groww.in/blog/category/tech', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Stock Market Order Matching Engine (Buy/Sell Price-Time Priority)', 'Maximum Profit in Stock Trading with Cooldown', 'Design Real-Time Portfolio P&L Calculator'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Groww Careers', url: 'https://groww.in/careers' }],
    skills: ['Java', 'Go', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Redis', 'Algorithms', 'System Design']
  },
  // Additional Indian IT Services Requested
  {
    name: 'Mphasis',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Bengaluru, Karnataka, India',
    locations: ['Bengaluru, India', 'Pune, India', 'Chennai, India', 'Hyderabad, India', 'New York, USA'],
    website: 'https://www.mphasis.com',
    careersUrl: 'https://careers.mphasis.com',
    foundedYear: 2000,
    description: 'Leading applied tech services and cloud transformation partner specializing in banking, capital markets, and cognitive payment solutions.',
    majorProducts: ['Next-Gen Cloud Solutions', 'Cognitive Payment Hub', 'Digital Modernization Architecture'],
    techAreas: ['Java', 'Spring Boot', 'Cloud Architecture (AWS/Azure)', 'Microservices', 'Mainframe Modernization', 'Data Engineering'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Graduate Engineer Trainee (GET) drives (₹3.5 - ₹5 LPA), Specialist Engineering Tracks (₹6 - ₹8 LPA).',
    interviewStages: [
      { roundNumber: 1, roundName: 'Aptitude & Technical Online Assessment', roundType: 'OA', duration: '90 mins', description: 'Quantitative, logical reasoning, and core programming quiz + 2 coding questions.', focusAreas: ['Quantitative Aptitude', 'Core Programming', 'Basic Arrays & Strings'] },
      { roundNumber: 2, roundName: 'Technical Interview', roundType: 'Technical', duration: '45 mins', description: 'Core CS fundamentals (OOP, DBMS, SQL joins), project explanation, and live code debugging.', focusAreas: ['OOP Principles', 'SQL Queries & Joins', 'Project Architecture', 'Exception Handling'] },
      { roundNumber: 3, roundName: 'Managerial & Client Delivery', roundType: 'Technical', duration: '30 mins', description: 'Problem-solving scenarios, adaptability to new enterprise tech, and team collaboration.', focusAreas: ['Client Communication', 'Adaptability', 'Situational Problem Solving'] },
      { roundNumber: 4, roundName: 'HR & Culture Fit', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Career aspirations, shift readiness, and organizational ethics alignment.', focusAreas: ['Professional Communication', 'Work Ethics', 'Career Growth Goals'] }
    ],
    officialResources: [
      { title: 'Mphasis Careers Hub', url: 'https://careers.mphasis.com', resourceType: 'Official Portal' }
    ],
    reportedTopics: ['OOP Pillars with Real-World Examples', 'SQL Self Join and Subqueries', 'String Reversal without Built-in Library', 'REST vs SOAP Web Services'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Mphasis Careers', url: 'https://careers.mphasis.com' }],
    skills: ['Java', 'SQL', 'Spring Boot', 'Python', 'OOP', 'Cloud Fundamentals', 'Data Structures']
  },
  {
    name: 'Persistent Systems',
    industry: 'Software & Technology Services',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Pune, Maharashtra, India',
    locations: ['Pune, India', 'Bengaluru, India', 'Hyderabad, India', 'Goa, India', 'Santa Clara, USA'],
    website: 'https://www.persistent.com',
    careersUrl: 'https://www.persistent.com/careers/',
    foundedYear: 1990,
    description: 'Global engineering and software product modernization partner focused on digital engineering, cloud ecosystems, and data-driven platforms.',
    majorProducts: ['Digital Product Engineering', 'Enterprise Cloud Migration Platforms', 'Healthcare & Life Sciences Tech'],
    techAreas: ['Java', 'Python', 'AWS & Azure', 'Microservices Architecture', 'Data Pipelines & Analytics', 'Salesforce Engineering'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure'],
    entryOpportunities: 'Persistent Martian Off-Campus Hiring (₹4.5 - ₹7 LPA), Summer Internships, Product Engineering Tracks.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding & Logical Assessment', roundType: 'OA', duration: '90 mins', description: 'Aptitude, core CS MCQs, and 2 hands-on coding challenges in Java/C++/Python.', focusAreas: ['Logical Reasoning', 'Data Structures', 'Algorithmic Problem Solving'] },
      { roundNumber: 2, roundName: 'Technical Interview 1', roundType: 'Technical', duration: '50 mins', description: 'In-depth assessment of data structures (arrays, linked lists, trees), OOP, and relational databases.', focusAreas: ['Data Structures & Algorithms', 'Database Normalization', 'OOP Design Patterns'] },
      { roundNumber: 3, roundName: 'Technical Interview 2', roundType: 'Technical', duration: '40 mins', description: 'Project deep-dive, API design, code debugging, and cloud/backend architectural fundamentals.', focusAreas: ['RESTful API Design', 'Project Code Walkthrough', 'Performance Tuning'] },
      { roundNumber: 4, roundName: 'HR & Alignment Round', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Cultural fit, team dynamics, continuous learning attitude, and company vision alignment.', focusAreas: ['Core Values', 'Collaboration', 'Learning Mindset'] }
    ],
    officialResources: [
      { title: 'Persistent Careers Portal', url: 'https://www.persistent.com/careers/', resourceType: 'Official Portal' }
    ],
    reportedTopics: ['Detect and Remove Loop in a Linked List', 'Polymorphism and Interface Design in Java', 'SQL Group By with Having Clause', 'Difference between Process and Thread'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Persistent Systems Careers', url: 'https://www.persistent.com/careers/' }],
    skills: ['Java', 'Python', 'C++', 'SQL', 'Data Structures', 'OOP', 'Spring Boot', 'REST APIs']
  },
  {
    name: 'Hexaware',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Navi Mumbai, Maharashtra, India',
    locations: ['Navi Mumbai, India', 'Chennai, India', 'Bengaluru, India', 'Pune, India', 'Iselin, USA'],
    website: 'https://hexaware.com',
    careersUrl: 'https://jobs.hexaware.com',
    foundedYear: 1990,
    description: 'Next-generation IT automation and cloud consultancy delivering automation-led business processes and enterprise software modernization.',
    majorProducts: ['Tensai Automation Platform', 'Cloud Modernization Solutions', 'Enterprise Quality Assurance'],
    techAreas: ['Java', 'Automation Testing & Selenium', 'Python', 'Azure Cloud', 'API Management', 'RPA'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Cloud and Infrastructure'],
    entryOpportunities: 'Graduate Engineer Training (₹4.0 - ₹6.0 LPA), Campus Connect drives.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Hexaware Aptitude & Technical Quiz', roundType: 'OA', duration: '75 mins', description: 'Verbal, quantitative, logical reasoning + basic programming snippets.', focusAreas: ['Quantitative Aptitude', 'Logical Reasoning', 'Pseudocode & Output Prediction'] },
      { roundNumber: 2, roundName: 'Live Technical Coding Round', roundType: 'Technical', duration: '45 mins', description: 'Basic coding problems, strings, arrays, OOP concepts, and SQL basics.', focusAreas: ['String Manipulation', 'Basic Array Algorithms', 'OOP Concepts', 'SQL Queries'] },
      { roundNumber: 3, roundName: 'Managerial & Technical Discussion', roundType: 'Technical', duration: '30 mins', description: 'Project architecture review, problem-solving mindset, and technology adaptability.', focusAreas: ['Project Experience', 'Automation Fundamentals', 'Problem Solving'] },
      { roundNumber: 4, roundName: 'HR Round', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Verification, career goals, willingness to relocate, and communication skills.', focusAreas: ['Communication', 'Culture Alignment', 'Relocation Readiness'] }
    ],
    officialResources: [
      { title: 'Hexaware Jobs Portal', url: 'https://jobs.hexaware.com', resourceType: 'Official Portal' }
    ],
    reportedTopics: ['Palindrome String and Anagram Check', 'SQL Aggregate Functions and Joins', 'OOP Encapsulation vs Abstraction', 'Exception Handling in Java/Python'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Hexaware Careers', url: 'https://jobs.hexaware.com' }],
    skills: ['Java', 'SQL', 'Automation Testing', 'Python', 'OOP', 'HTML/CSS', 'Data Structures']
  },
  {
    name: 'Coforge',
    industry: 'IT Services & Consulting',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'IT Services and Consulting',
    headquarters: 'Noida, Uttar Pradesh, India',
    locations: ['Noida, India', 'Bengaluru, India', 'Hyderabad, India', 'Pune, India', 'London, UK', 'Princeton, USA'],
    website: 'https://www.coforge.com',
    careersUrl: 'https://www.coforge.com/careers',
    foundedYear: 1992,
    description: 'Global digital services and solutions provider specializing in financial services, insurance, and travel & hospitality modernization.',
    majorProducts: ['Digital Process Automation', 'Core Insurance Modernization', 'Cloud & Data Migration Platforms'],
    techAreas: ['Java & Spring Boot', 'Microservices', 'Pega BPM', 'SQL & Relational DBs', 'Cloud Infrastructure (AWS/Azure)'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Graduate Engineer Trainee Campus Hiring (₹3.75 - ₹5.5 LPA), Experienced Lateral Roles.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Assessment Test', roundType: 'OA', duration: '90 mins', description: 'Quantitative aptitude, verbal ability, and two programming questions.', focusAreas: ['Quantitative Aptitude', 'Analytical Thinking', 'Coding Basics'] },
      { roundNumber: 2, roundName: 'Technical Discussion', roundType: 'Technical', duration: '45 mins', description: 'Core programming language knowledge, OOP pillars, database queries, and data structures.', focusAreas: ['OOP Principles', 'SQL Queries', 'Data Structures (Arrays/Lists)', 'REST Services'] },
      { roundNumber: 3, roundName: 'Solution Architecture & Practical Round', roundType: 'Technical', duration: '35 mins', description: 'Practical coding, system understanding, code walk of previous projects.', focusAreas: ['Project Walkthrough', 'Debugging Code', 'API Concepts'] },
      { roundNumber: 4, roundName: 'HR Interview', roundType: 'Behavioral/HR', duration: '20 mins', description: 'Company culture match, adaptability, shifts, and career expectations.', focusAreas: ['Professionalism', 'Adaptability', 'Team Player Attitude'] }
    ],
    officialResources: [
      { title: 'Coforge Careers Hub', url: 'https://www.coforge.com/careers', resourceType: 'Official Portal' }
    ],
    reportedTopics: ['Difference between Abstract Class and Interface', 'SQL Joins and Primary Key vs Unique Key', 'Fibonacci Series Iterative vs Recursive', 'Basic Spring Boot Annotations'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Coforge Careers', url: 'https://www.coforge.com/careers' }],
    skills: ['Java', 'SQL', 'Spring Boot', 'Data Structures', 'OOP', 'Web Services', 'Git']
  },
  // Additional Indian Product & Startup Companies Requested
  {
    name: 'BrowserStack',
    industry: 'Software & Cloud Testing',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Mumbai, Maharashtra, India / San Francisco, CA',
    locations: ['Mumbai, India', 'Bengaluru, India', 'San Francisco, USA', 'Dublin, Ireland'],
    website: 'https://www.browserstack.com',
    careersUrl: 'https://www.browserstack.com/careers',
    foundedYear: 2011,
    description: 'World leading web and mobile testing platform used by over 50,000 global customers to test apps across thousands of real desktop browsers and mobile devices.',
    majorProducts: ['BrowserStack Live', 'Automate Cloud', 'App Live & App Automate', 'Percy Visual Testing'],
    techAreas: ['Ruby on Rails', 'Node.js', 'Go', 'Distributed Real Device Clouds', 'Docker & Kubernetes', 'Real-Time Video Streaming', 'WebRTC'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Cloud and Infrastructure'],
    entryOpportunities: 'Software Engineer - Product (₹18 - ₹26 LPA), Summer Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: 'Challenging algorithmic questions on arrays, trees, and dynamic programming.', focusAreas: ['Data Structures & Algorithms', 'Complexity Optimization', 'Edge Cases'] },
      { roundNumber: 2, roundName: 'Machine Coding / Architecture Round', roundType: 'Technical', duration: '90-120 mins', description: 'Build an extensible, concurrent system component (e.g., in-memory cache or task executor) with clean design.', focusAreas: ['Clean Code Principles', 'Concurrency & Locking', 'OOP Extensibility', 'Unit Tests'] },
      { roundNumber: 3, roundName: 'Core Algorithms & Data Structures', roundType: 'Technical', duration: '60 mins', description: 'In-depth problem solving covering graphs, binary search, trees, and concurrency.', focusAreas: ['Graph Traversal (BFS/DFS)', 'Concurrency Primitives', 'Space/Time Proofs'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design a distributed device allocation pool, real-time video stream proxy, or high-scale logging engine.', focusAreas: ['Distributed Systems', 'Low Latency Networking', 'Resource Pool Schedulers', 'Fault Tolerance'] },
      { roundNumber: 5, roundName: 'Engineering Leadership & Culture Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Product mindset, ownership, craftsmanship, and developer-first empathy.', focusAreas: ['Extreme Ownership', 'Craftsmanship', 'Customer Obsession'] }
    ],
    officialResources: [
      { title: 'BrowserStack Careers Hub', url: 'https://www.browserstack.com/careers', resourceType: 'Official Portal' },
      { title: 'BrowserStack Engineering Blog', url: 'https://www.browserstack.com/blog', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design a Distributed Real Device Allocation Scheduler', 'Implement Thread-Safe LRU Cache with Expiry', 'Design WebRTC Live Video Streaming Proxy for Real Device Screen Mirroring'],
    verificationStatus: 'Verified',
    sources: [{ title: 'BrowserStack Careers', url: 'https://www.browserstack.com/careers' }],
    skills: ['Ruby', 'Go', 'Node.js', 'Distributed Systems', 'Docker', 'Linux Internals', 'Algorithms', 'System Design']
  },
  {
    name: 'Postman',
    industry: 'API Platform & Developer Tools',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Bengaluru, Karnataka, India / San Francisco, CA',
    locations: ['Bengaluru, India', 'San Francisco, USA', 'Remote Global'],
    website: 'https://www.postman.com',
    careersUrl: 'https://www.postman.com/careers/',
    foundedYear: 2014,
    description: 'Leading API platform empowering more than 30 million developers across 500,000 organizations to build, test, monitor, and collaborate on APIs.',
    majorProducts: ['Postman API Client', 'Postman API Workspaces', 'Mock Servers', 'Postman Newman Test CLI'],
    techAreas: ['JavaScript & TypeScript', 'Node.js Internals', 'Electron Desktop Architecture', 'React', 'Distributed API Gateways', 'GraphQL & gRPC'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Business and Product'],
    entryOpportunities: 'Software Engineer - API Platform (₹16 - ₹24 LPA), Student Fellowships, Developer Advocacy.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding & API Design Challenge', roundType: 'OA', duration: '90 mins', description: 'Algorithmic problem solving and hands-on REST API implementation challenge.', focusAreas: ['JavaScript/TypeScript Foundations', 'API Design', 'Data Structures'] },
      { roundNumber: 2, roundName: 'Machine Coding / Take-Home Review', roundType: 'Technical', duration: '90 mins', description: 'Implement or live-extend an API collection parser, rate limiter, or HTTP proxy service.', focusAreas: ['Modular Code', 'Asynchronous JS / Event Loop', 'HTTP Spec Adherence', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'Low-Level Design & Core Problem Solving', roundType: 'Technical', duration: '60 mins', description: 'Data structures, tree/graph traversal, and clean architectural design patterns.', focusAreas: ['Design Patterns', 'Tree & Graph Algorithms', 'Memory Management'] },
      { roundNumber: 4, roundName: 'Distributed API Platform System Design', roundType: 'System Design', duration: '60 mins', description: 'Design a global webhook delivery system, real-time API monitoring cluster, or collaborative API repository.', focusAreas: ['Event-Driven Architecture', 'Distributed Caching', 'Webhook Reliability (At-Least-Once)', 'Scalability'] },
      { roundNumber: 5, roundName: 'Culture & Developer Empathy Interview', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Empathy for developers, collaborative problem solving, open source mindset, and product craft.', focusAreas: ['Developer Empathy', 'Open Communication', 'Product Obsession'] }
    ],
    officialResources: [
      { title: 'Postman Careers Hub', url: 'https://www.postman.com/careers/', resourceType: 'Official Portal' },
      { title: 'Postman Engineering Blog', url: 'https://blog.postman.com', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design a Reliable Webhook Notification Service with Exponential Backoff Retries', 'Implement an Event Emitter with Once and Wildcard Listeners in TypeScript', 'Design Collaborative API Workspace Sync Engine'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Postman Careers', url: 'https://www.postman.com/careers/' }],
    skills: ['JavaScript', 'TypeScript', 'Node.js', 'REST APIs', 'GraphQL', 'System Design', 'Algorithms', 'Electron']
  },
  {
    name: 'Chargebee',
    industry: 'Fintech & SaaS Billing',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'Chennai, Tamil Nadu, India / San Francisco, CA',
    locations: ['Chennai, India', 'Bengaluru, India', 'San Francisco, USA', 'Amsterdam, Netherlands'],
    website: 'https://www.chargebee.com',
    careersUrl: 'https://careers.chargebee.com',
    foundedYear: 2011,
    description: 'Leading subscription billing and revenue management platform helping high-growth SaaS companies automate billing, revenue recognition, and payment collections.',
    majorProducts: ['Subscription Management Engine', 'RevRec Automated Accounting', 'Payment Gateway Routing', 'Receivables Automation'],
    techAreas: ['Java', 'Spring Boot', 'MySQL & Aurora', 'AWS Cloud Infrastructure', 'Distributed Transaction Engines', 'Apache Kafka'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure'],
    entryOpportunities: 'Product Engineer - Backend/Frontend (₹14 - ₹22 LPA), Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on arrays, maps, and dynamic programming.', focusAreas: ['Data Structures', 'Algorithmic Efficiency', 'Edge Cases'] },
      { roundNumber: 2, roundName: 'Machine Coding Round', roundType: 'Technical', duration: '90 mins', description: 'Implement an extensible subscription prorated invoicing calculator or coupon engine.', focusAreas: ['Clean OOP Architecture', 'Design Patterns (Strategy, State)', 'Financial Math Precision', 'Unit Tests'] },
      { roundNumber: 3, roundName: 'Data Structures & Problem Solving', roundType: 'Technical', duration: '60 mins', description: 'Trees, recursion, graphs, and relational database transactional queries.', focusAreas: ['Algorithms', 'ACID Transactions', 'Concurrency Isolation'] },
      { roundNumber: 4, roundName: 'High-Scale Transaction System Design', roundType: 'System Design', duration: '60 mins', description: 'Design a distributed recurring billing engine, idempotency middleware, or payment routing system.', focusAreas: ['Idempotency Keys', 'Distributed Scheduling', 'Dead Letter Queues', 'Database Sharding'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Values Alignment', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Financial reliability, building for enterprise trust, curiosity, and teamwork.', focusAreas: ['Integrity', 'Ownership', 'Customer Focus'] }
    ],
    officialResources: [
      { title: 'Chargebee Careers Portal', url: 'https://careers.chargebee.com', resourceType: 'Official Portal' },
      { title: 'Chargebee Engineering Blog', url: 'https://www.chargebee.com/blog', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design a High-Throughput Recurring Subscription Billing Scheduler', 'Implement Double-Entry Ledger with Idempotent Payment Processing', 'Database Locking Strategies for High-Concurrency Invoicing'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Chargebee Careers', url: 'https://careers.chargebee.com' }],
    skills: ['Java', 'Spring Boot', 'MySQL', 'Kafka', 'AWS', 'System Design', 'Algorithms', 'Idempotency']
  },
  {
    name: 'Druva',
    industry: 'Cloud Data Protection & Cyber Resiliency',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Product Technology',
    headquarters: 'Pune, Maharashtra, India / Sunnyvale, CA',
    locations: ['Pune, India', 'Hyderabad, India', 'Sunnyvale, USA', 'London, UK'],
    website: 'https://www.druva.com',
    careersUrl: 'https://www.druva.com/about/careers/',
    foundedYear: 2008,
    description: 'Pioneering SaaS data protection platform delivering autonomous ransomware recovery, cloud backup, and cyber resiliency built natively on AWS.',
    majorProducts: ['Druva Data Resiliency Cloud', 'Ransomware Recovery Orchestration', 'Cloud-Native M365 & Endpoint Backup'],
    techAreas: ['Python', 'C++', 'Go', 'AWS Native Architecture (S3, DynamoDB, Lambda)', 'Global Deduplication Engines', 'Distributed Storage'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Associate Software Engineer (₹12 - ₹18 LPA), Cloud Platform Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: 'Data structures, algorithm complexity, and systems programming questions.', focusAreas: ['Data Structures & Algorithms', 'Time/Space Complexity', 'Hashing'] },
      { roundNumber: 2, roundName: 'Hands-on Coding & Problem Solving', roundType: 'Technical', duration: '60 mins', description: 'Tree/graph algorithms, bit manipulation, and memory-efficient data structures.', focusAreas: ['Binary Trees', 'Bit Manipulation', 'Memory Allocation'] },
      { roundNumber: 3, roundName: 'Systems Programming & OS Fundamentals', roundType: 'Technical', duration: '60 mins', description: 'Operating system internals, multithreading, file systems, and network sockets.', focusAreas: ['OS Internals', 'Multithreading & Locks', 'File System Architecture', 'Socket Programming'] },
      { roundNumber: 4, roundName: 'Distributed Cloud Storage System Design', roundType: 'System Design', duration: '60 mins', description: 'Design a petabyte-scale cloud backup repository with global deduplication and encryption.', focusAreas: ['Deduplication Algorithms (Content-Defined Chunking)', 'AWS S3 Tiering', 'Encryption Key Management', 'Distributed Indexing'] },
      { roundNumber: 5, roundName: 'Leadership & Culture Interview', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Engineering rigor, resilience mindset, customer data privacy, and teamwork.', focusAreas: ['Engineering Rigor', 'Data Privacy', 'Team Collaboration'] }
    ],
    officialResources: [
      { title: 'Druva Careers Portal', url: 'https://www.druva.com/about/careers/', resourceType: 'Official Portal' },
      { title: 'Druva Engineering Blog', url: 'https://www.druva.com/blog', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design a Global Deduplication Storage Engine using Content-Defined Chunking (Rabin Fingerprints)', 'Implement a Concurrent B-Tree for Fast File Metadata Indexing', 'Design Zero-Downtime Backup System for Distributed Kubernetes Volumes'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Druva Careers', url: 'https://www.druva.com/about/careers/' }],
    skills: ['Python', 'C++', 'Go', 'AWS', 'Distributed Storage', 'Operating Systems', 'System Design', 'Algorithms']
  }
];

module.exports = companiesPart2;
