/**
 * CareerCompass AI - Verified Companies Knowledge Base (Part 3)
 * Categories:
 * - Enterprise & Cloud (6 Companies)
 * - Additional Engineering & Technology (13 Companies)
 */

const companiesPart3 = [
  // ==========================================
  // 4. ENTERPRISE & CLOUD (6 Companies)
  // ==========================================
  {
    name: 'SAP',
    industry: 'Enterprise Software & Cloud ERP',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Walldorf, Germany',
    locations: ['Bengaluru, India', 'Gurgaon, India', 'Pune, India', 'Walldorf, Germany', 'Palo Alto, USA'],
    website: 'https://www.sap.com',
    careersUrl: 'https://jobs.sap.com',
    foundedYear: 1972,
    description: 'World market leader in enterprise application software, machine learning, and ERP cloud solutions (S/4HANA, BTP, SuccessFactors).',
    majorProducts: ['SAP S/4HANA (Cloud ERP)', 'SAP Business Technology Platform (BTP)', 'SAP SuccessFactors', 'SAP Ariba', 'SAP HANA In-Memory Database'],
    techAreas: ['In-Memory Computing (HANA Database)', 'Enterprise Java & Spring', 'Node.js & Go Microservices', 'Kubernetes & Cloud Foundry (Gardener)', 'TypeScript/React (SAP Fiori)'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'SAP Scholar Program (Work-Integrated Learning), Early Career Developer (₹8.5 - ₹14.0 LPA), Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerEarth)', roundType: 'OA', duration: '90 mins', description: '2 algorithmic coding problems + Computer Science fundamental MCQs.', focusAreas: ['Arrays & HashMaps', 'Trees & Graph Traversal', 'OOP & DBMS MCQs'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (Data Structures & OOP)', roundType: 'Technical', duration: '60 mins', description: 'In-depth problem solving in Java/C++, memory management, and OOP design principles.', focusAreas: ['OOP Principles in Depth', 'Binary Trees', 'Time & Space Complexity', 'Clean Coding'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (DB & System Architecture)', roundType: 'System Design', duration: '60 mins', description: 'Relational database normalization, indexing, in-memory databases, and RESTful service design.', focusAreas: ['Database Indexing (B-Trees)', 'ACID & Transactions', 'REST API Design', 'Microservices'] },
      { roundNumber: 4, roundName: 'Managerial & Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Customer focus, teamwork across global distributed engineering teams, and continuous learning.', focusAreas: ['Customer Focus', 'Global Team Collaboration', 'Problem Solving Mindset'] }
    ],
    officialResources: [
      { title: 'SAP Careers Hub', url: 'https://jobs.sap.com', resourceType: 'Official Portal' },
      { title: 'SAP Community & Engineering Blogs', url: 'https://community.sap.com/topics/blogs', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Invert Binary Tree', 'Explain In-Memory Database Architecture vs Disk-Based Storage', 'Design Hotel Room Reservation System (LLD)', 'SQL Query with Self-Join'],
    verificationStatus: 'Verified',
    sources: [{ title: 'SAP Careers', url: 'https://jobs.sap.com' }],
    skills: ['Java', 'SQL', 'C++', 'Spring Boot', 'Data Structures', 'Database Internals', 'Cloud']
  },
  {
    name: 'ServiceNow',
    industry: 'Enterprise Cloud & Workflow Automation',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Santa Clara, California, USA',
    locations: ['Hyderabad, India', 'Bengaluru, India', 'Santa Clara, USA', 'San Diego, USA'],
    website: 'https://www.servicenow.com',
    careersUrl: 'https://careers.servicenow.com',
    foundedYear: 2004,
    description: 'Leading digital workflow company providing the Now Platform to connect people, functions, and systems across organizations to optimize productivity.',
    majorProducts: ['Now Platform', 'IT Service Management (ITSM)', 'IT Operations Management (ITOM)', 'Customer Service Management (CSM)', 'Now Assist Generative AI'],
    techAreas: ['High-Performance Java Backend', 'Multi-Instance Cloud Architecture', 'JavaScript / Rhino & Web Components', 'MariaDB / MySQL Clustering', 'Kafka', 'AI Workflows'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Software Engineer University Graduate (₹18 - ₹26 LPA), Summer Internships in Hyderabad and Bengaluru.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerRank)', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, trees, and graphs.', focusAreas: ['Dynamic Programming', 'Graph BFS/DFS', 'Binary Trees'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on optimal Big-O bounds and clean modularity.', focusAreas: ['Heaps & Priority Queues', 'Hash Maps', 'Sliding Window', 'Code Quality'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2 (LLD / OS)', roundType: 'Technical', duration: '60 mins', description: 'Object-oriented design, threading, concurrency, and database transactions.', focusAreas: ['Low-Level Design Patterns', 'Multithreading & Locks', 'Database Indexing'] },
      { roundNumber: 4, roundName: 'System Architecture / Hiring Manager', roundType: 'System Design', duration: '60 mins', description: 'Scalable cloud workflows, event-driven pipelines, and alignment with ServiceNow core values.', focusAreas: ['Workflow Engine Design', 'Event Streaming', 'Customer Success', 'Ownership'] }
    ],
    officialResources: [
      { title: 'ServiceNow Careers', url: 'https://careers.servicenow.com', resourceType: 'Official Portal' },
      { title: 'ServiceNow Developer Program', url: 'https://developer.servicenow.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Design Workflow Approval State Machine', 'Serialize and Deserialize N-Ary Tree', 'Implement LRU Cache with O(1) Evictions', 'Course Schedule II Topological Sort'],
    verificationStatus: 'Verified',
    sources: [{ title: 'ServiceNow Careers', url: 'https://careers.servicenow.com' }],
    skills: ['Java', 'JavaScript', 'SQL', 'Algorithms', 'System Design', 'Data Structures', 'Cloud Architecture']
  },
  {
    name: 'VMware (Broadcom)',
    industry: 'Virtualization & Cloud Infrastructure',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Palo Alto, California, USA',
    locations: ['Bengaluru, India', 'Pune, India', 'Palo Alto, USA', 'Austin, USA'],
    website: 'https://www.broadcom.com',
    careersUrl: 'https://www.broadcom.com/company/careers',
    foundedYear: 1998,
    description: 'Pioneered x86 server virtualization and multi-cloud solutions (vSphere, NSX, vSAN, Tanzu), empowering enterprise hybrid cloud deployments.',
    majorProducts: ['VMware vSphere (ESXi Hypervisor)', 'VMware vSAN', 'VMware NSX (Software-Defined Networking)', 'Tanzu Kubernetes Operations'],
    techAreas: ['Hypervisor & OS Kernel Internals', 'C/C++ High Performance Systems', 'Distributed Storage & File Systems', 'Software-Defined Networking (SDN)', 'Go & Kubernetes Ecosystem'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Member of Technical Staff - 1 (MTS-1: ₹16 - ₹24 LPA), Systems Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Technical Assessment', roundType: 'OA', duration: '90 mins', description: 'Algorithms, OS fundamentals (virtual memory, page tables), and C/C++ pointer questions.', focusAreas: ['Pointers & Dynamic Memory', 'Virtual Memory & Paging', 'Data Structures'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (C++ & Operating Systems)', roundType: 'Technical', duration: '60 mins', description: 'Memory management, concurrency, semaphores, process vs thread scheduling, and algorithmic coding.', focusAreas: ['Operating Systems Internals', 'Threads vs Processes', 'Binary Trees', 'Deadlock Conditions'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Distributed Systems & Networks)', roundType: 'Technical', duration: '60 mins', description: 'Socket programming, distributed consensus, network protocols, and file system design.', focusAreas: ['TCP/IP Stack', 'File Systems (Inodes)', 'Socket Programming in C/C++'] },
      { roundNumber: 4, roundName: 'Managerial & Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Engineering depth, handling complex systems debugging, and collaborative integrity.', focusAreas: ['Engineering Rigor', 'Continuous Learning', 'Teamwork'] }
    ],
    officialResources: [
      { title: 'Broadcom Careers Portal', url: 'https://www.broadcom.com/company/careers', resourceType: 'Official Portal' },
      { title: 'VMware Open Source Tech Blog', url: 'https://blogs.vmware.com/opensource/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Implement Custom Malloc/Free with Free-List Management', 'Explain Virtual Memory to Physical Address Translation', 'Design Distributed File Locking Protocol'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Broadcom / VMware Careers', url: 'https://www.broadcom.com/company/careers' }],
    skills: ['C', 'C++', 'Operating Systems', 'Linux Kernel', 'Virtualization', 'Networking', 'Data Structures']
  },
  {
    name: 'Dell Technologies',
    industry: 'Enterprise Hardware, Storage & Cloud',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Round Rock, Texas, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Round Rock, USA', 'Hopkinton, USA'],
    website: 'https://www.dell.com',
    careersUrl: 'https://jobs.dell.com',
    foundedYear: 1984,
    description: 'Global technology provider driving digital transformation with enterprise storage (PowerStore, PowerScale), PowerEdge servers, PC ecosystems, and APEX cloud services.',
    majorProducts: ['Dell PowerEdge Servers', 'PowerStore & PowerScale Storage Arrays', 'Dell Latitude & XPS Laptops', 'APEX Multi-Cloud Services', 'iDRAC Remote Management'],
    techAreas: ['Storage Area Networks (SAN/NAS)', 'Linux Kernel & Embedded C/C++', 'Python & Automation Frameworks', 'Firmware (UEFI/BIOS)', 'Java Enterprise Services'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Cloud and Infrastructure'],
    entryOpportunities: 'Software Engineer 1 (₹10 - ₹16 LPA), Student Internships in Storage & Server R&D.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Aptitude & Coding Test', roundType: 'OA', duration: '90 mins', description: 'Aptitude, OS & storage concepts, and 2 algorithmic coding problems.', focusAreas: ['Quantitative Aptitude', 'OS Concepts', 'Array & String Manipulation'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (Data Structures & C/C++/Java)', roundType: 'Technical', duration: '60 mins', description: 'Core data structures (Linked Lists, Stacks, Trees), pointers, and OOP.', focusAreas: ['Pointers & Dynamic Memory', 'Binary Trees', 'OOP Principles'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Operating Systems & Storage)', roundType: 'Technical', duration: '60 mins', description: 'File systems, caching algorithms, RAID levels, storage protocols (NVMe, iSCSI), and networking.', focusAreas: ['RAID Levels (0, 1, 5, 6)', 'Storage Protocols', 'OS Thread Scheduling'] },
      { roundNumber: 4, roundName: 'HR & Culture', roundType: 'Behavioral/HR', duration: '30 mins', description: 'Dell culture code, teamwork, diversity, and customer-first engineering attitude.', focusAreas: ['Culture Code', 'Collaboration', 'Problem Solving'] }
    ],
    officialResources: [
      { title: 'Dell Careers Portal', url: 'https://jobs.dell.com', resourceType: 'Official Portal' },
      { title: 'Dell Technologies Info Hub', url: 'https://infohub.delltechnologies.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Implement LRU Cache with Hash Map and Doubly Linked List', 'Explain Difference between RAID 5 and RAID 6', 'Detect and Remove Loop in a Singly Linked List'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Dell Jobs', url: 'https://jobs.dell.com' }],
    skills: ['C', 'C++', 'Java', 'Python', 'Operating Systems', 'Storage Technologies', 'Data Structures']
  },
  {
    name: 'Hewlett Packard Enterprise',
    industry: 'Edge-to-Cloud Platform & Enterprise Systems',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Houston, Texas, USA',
    locations: ['Bengaluru, India', 'Houston, USA', 'San Jose, USA', 'Bristol, UK'],
    website: 'https://www.hpe.com',
    careersUrl: 'https://careers.hpe.com',
    foundedYear: 2015,
    description: 'Global edge-to-cloud company helping organizations accelerate outcomes with HPE GreenLake cloud platform, ProLiant servers, Alletra storage, and Aruba networking.',
    majorProducts: ['HPE GreenLake (Edge-to-Cloud Platform)', 'HPE ProLiant Servers', 'HPE Alletra Storage Arrays', 'Aruba Cloud Networking', 'Cray Supercomputing'],
    techAreas: ['Edge Computing & IoT', 'Storage Systems & High-Performance Computing (Cray)', 'Linux Kernel & System Software', 'Go, Python & Java', 'Cloud Native Kubernetes'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Graduate Software Engineer (₹12 - ₹18 LPA), College Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: 'MCQs on CS fundamentals (OS, Networks, DBMS) + 2 coding problems.', focusAreas: ['Data Structures', 'Operating Systems', 'Networking Basics'] },
      { roundNumber: 2, roundName: 'Technical Interview 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving, pointers, time complexity, and recursion.', focusAreas: ['Binary Trees', 'Linked Lists', 'Bitwise Manipulation', 'Time Complexity'] },
      { roundNumber: 3, roundName: 'Technical Interview 2 (Systems & Networks)', roundType: 'Technical', duration: '60 mins', description: 'Networking layers, multithreading, Linux commands, and cloud infrastructure concepts.', focusAreas: ['TCP/IP & UDP', 'Process Synchronization', 'Linux CLI & Scripting'] },
      { roundNumber: 4, roundName: 'Managerial & HR', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Project discussions, behavioral fit, and alignment with HPE cultural values.', focusAreas: ['Ownership', 'Integrity', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'HPE Careers Portal', url: 'https://careers.hpe.com', resourceType: 'Official Portal' },
      { title: 'HPE Developer Community', url: 'https://developer.hpe.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Find Middle Element in Linked List in One Pass', 'Explain Semaphore vs Mutex with Producer-Consumer Problem', 'Design Subnetting Scheme for 1000 Hosts'],
    verificationStatus: 'Verified',
    sources: [{ title: 'HPE Careers', url: 'https://careers.hpe.com' }],
    skills: ['C', 'C++', 'Java', 'Python', 'Networking', 'Linux', 'Operating Systems', 'Cloud']
  },
  {
    name: 'Red Hat',
    industry: 'Open Source Software & Hybrid Cloud',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Enterprise and Cloud',
    headquarters: 'Raleigh, North Carolina, USA',
    locations: ['Bengaluru, India', 'Pune, India', 'Raleigh, USA', 'Boston, USA', 'Brno, Czech Republic'],
    website: 'https://www.redhat.com',
    careersUrl: 'https://www.redhat.com/en/jobs',
    foundedYear: 1993,
    description: 'World leading provider of enterprise open source solutions, using a community-powered approach to deliver Linux, hybrid cloud, container, and Kubernetes technologies.',
    majorProducts: ['Red Hat Enterprise Linux (RHEL)', 'Red Hat OpenShift (Container Platform)', 'Ansible Automation Platform', 'Red Hat Ceph Storage', 'Quarkus Java Runtime'],
    techAreas: ['Linux Kernel & C', 'Kubernetes & Go / Golang', 'Container Runtimes (CRI-O, Podman)', 'Ansible / YAML Automation', 'Open Source Ecosystem & Git Workflows'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Associate Software Engineer (₹12 - ₹18 LPA), Open Source Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment', roundType: 'OA', duration: '90 mins', description: 'Algorithmic problem solving and Linux systems questions.', focusAreas: ['Data Structures', 'Linux Shell & Commands', 'Algorithm Complexity'] },
      { roundNumber: 2, roundName: 'Technical Coding Round (Go / Python / C)', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving, file I/O, concurrency, and clean open source coding conventions.', focusAreas: ['Data Structures', 'Concurrency in Go/Python/C', 'Clean Code Principles'] },
      { roundNumber: 3, roundName: 'Systems, Linux & Container Internals', roundType: 'Technical', duration: '60 mins', description: 'Linux namespaces, cgroups, process isolation, Kubernetes architecture, and networking.', focusAreas: ['Linux Namespaces & CGroups', 'Kubernetes Architecture', 'Docker / Container Runtimes', 'Networking'] },
      { roundNumber: 4, roundName: 'Open Source Culture & Collaboration', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Open decision framework, transparent collaboration, meritocracy, and community contribution.', focusAreas: ['Open Source Mindset', 'Transparency', 'Meritocracy & Teamwork'] }
    ],
    officialResources: [
      { title: 'Red Hat Careers Portal', url: 'https://www.redhat.com/en/jobs', resourceType: 'Official Portal' },
      { title: 'Red Hat Developer Blog', url: 'https://developers.redhat.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Explain How Container Namespaces and CGroups Provide Process Isolation', 'Implement Circular Queue in Go or C', 'Design Kubernetes Custom Resource Definition (CRD) Operator'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Red Hat Careers', url: 'https://www.redhat.com/en/jobs' }],
    skills: ['Linux', 'Go', 'Python', 'C', 'Kubernetes', 'Docker', 'Ansible', 'Git', 'Open Source']
  },

  // ==========================================
  // 5. ADDITIONAL ENGINEERING & TECHNOLOGY (13 Companies)
  // ==========================================
  {
    name: 'Atlassian',
    industry: 'Team Collaboration & Developer Software',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Sydney, Australia',
    locations: ['Bengaluru, India', 'Sydney, Australia', 'San Francisco, USA', 'Amsterdam, Netherlands'],
    website: 'https://www.atlassian.com',
    careersUrl: 'https://www.atlassian.com/company/careers',
    foundedYear: 2002,
    description: 'Software company that builds tools for software developers, project managers, and team collaboration (Jira, Confluence, Trello, Bitbucket).',
    majorProducts: ['Jira Software', 'Confluence (Knowledge Management)', 'Trello', 'Bitbucket', 'Jira Service Management', 'Loom (Acquired)'],
    techAreas: ['Java / Spring Boot Backend', 'React / TypeScript Microfrontends', 'AWS Cloud Architecture', 'High-Scale Graph Databases', 'GraphQL & Microservices'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Graduate Software Engineer (₹24 - ₹36 LPA), Summer Internships across India and Australia.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerRank)', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, hash maps, and strings.', focusAreas: ['Dynamic Programming', 'Hash Maps', 'String Parsing'] },
      { roundNumber: 2, roundName: 'Coding & Data Structures Round', roundType: 'Technical', duration: '60 mins', description: 'Live coding with strict focus on code readability, modularity, and automated unit tests.', focusAreas: ['Clean Coding Standards', 'Trees & Graphs', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'System Design & Distributed Services', roundType: 'System Design', duration: '60 mins', description: 'Design large-scale collaborative services (e.g., Jira issue audit trail, collaborative real-time editor).', focusAreas: ['Real-Time Event Broadcast', 'Database Indexing', 'Cache Invalidation', 'Rate Limiting'] },
      { roundNumber: 4, roundName: 'Atlassian Values & Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Atlassian 5 Core Values: Open Company No Bullshit, Build with Heart & Balance, Play as a Team, Be the Change You Seek, Don’t #@!% the Customer.', focusAreas: ['Open Company No Bullshit', 'Play as a Team', 'Customer Empathy'] }
    ],
    officialResources: [
      { title: 'Atlassian Careers Portal', url: 'https://www.atlassian.com/company/careers', resourceType: 'Official Portal' },
      { title: 'Atlassian Engineering Tech Blog', url: 'https://www.atlassian.com/engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Collaborative Real-Time Document Editing with CRDT', 'Find Median in Data Stream', 'Design Rate Limiter for Public REST APIs with Sliding Window'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Atlassian Careers', url: 'https://www.atlassian.com/company/careers' }],
    skills: ['Java', 'TypeScript', 'React', 'AWS', 'System Design', 'Algorithms', 'Microservices', 'GraphQL']
  },
  {
    name: 'Uber',
    industry: 'Mobility, Ridesharing & Delivery',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Francisco, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'San Francisco, USA', 'Amsterdam, Netherlands'],
    website: 'https://www.uber.com',
    careersUrl: 'https://www.uber.com/us/en/careers/',
    foundedYear: 2009,
    description: 'Pioneer of the mobility revolution connecting riders and drivers, food delivery via Uber Eats, and freight logistics worldwide.',
    majorProducts: ['Uber Rider & Driver Apps', 'Uber Eats', 'Uber Freight', 'H3 Hexagonal Spatial Index', 'M3 Metrics Engine'],
    techAreas: ['Go / Golang & Java Microservices', 'H3 Hexagonal Geo-Spatial Indexing', 'Kafka & Schemaless / Docstore Database', 'Apache Flink Stream Processing', 'Real-Time Dispatch Algorithms'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Software Engineer 1 (₹28 - ₹42 LPA), Uber Campus Recruiting, Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (CodeSignal)', roundType: 'OA', duration: '70 mins', description: '4 algorithmic questions on arrays, strings, matrix manipulations, and dynamic programming.', focusAreas: ['Matrix Manipulations', 'HashMaps & Arrays', 'Dynamic Programming', 'Coding Speed'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on clean edge case handling and optimization.', focusAreas: ['Graph Shortest Path', 'Trees & Priority Queues', 'Time Complexity'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2 (Concurrency / LLD)', roundType: 'Technical', duration: '60 mins', description: 'Multithreading, lock-free queues, low-level object-oriented design, and thread safety.', focusAreas: ['Concurrency & Thread Safety', 'Deadlock Avoidance', 'Design Patterns'] },
      { roundNumber: 4, roundName: 'Distributed System Design', roundType: 'System Design', duration: '60 mins', description: 'High-availability geo-spatial tracking, driver-rider matching algorithm, dynamic surge pricing.', focusAreas: ['Geo-spatial Indexing (H3)', 'Real-Time WebSocket Streams', 'High-Throughput Caching', 'Event Sourcing'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Uber Values', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Go get it, trip obsessed, build with heart, stand for safety, celebrate differences.', focusAreas: ['Trip Obsessed', 'Stand for Safety', 'Ownership'] }
    ],
    officialResources: [
      { title: 'Uber Careers Portal', url: 'https://www.uber.com/us/en/careers/', resourceType: 'Official Portal' },
      { title: 'Uber Engineering Tech Blog', url: 'https://www.uber.com/en-IN/blog/engineering/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Real-Time Cab Dispatch and Proximity Driver Matching', 'Word Ladder Transformation Path', 'Design Distributed Rate Limiter Supporting 500k RPS', 'Course Schedule II'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Uber Careers', url: 'https://www.uber.com/us/en/careers/' }],
    skills: ['Go', 'Java', 'Algorithms', 'System Design', 'Kafka', 'Geo-spatial Indexing', 'Distributed Systems']
  },
  {
    name: 'Airbnb',
    industry: 'Online Marketplace & Hospitality',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'San Francisco, California, USA',
    locations: ['Bengaluru, India', 'San Francisco, USA', 'Seattle, USA', 'Dublin, Ireland'],
    website: 'https://www.airbnb.com',
    careersUrl: 'https://careers.airbnb.com',
    foundedYear: 2008,
    description: 'Community-driven hospitality company that provides an online marketplace for lodging, homestays, vacation rentals, and tourism experiences.',
    majorProducts: ['Airbnb Host & Guest Platform', 'Airflow (Workflow Orchestrator - Originated)', 'Chronos', 'Lottie (Animation Framework)'],
    techAreas: ['Ruby on Rails & Java', 'React & Design Systems (DLS)', 'GraphQL Microservices', 'Apache Airflow Data Pipelines', 'MySQL & DynamoDB'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'New Graduate Software Engineer, Summer Software Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: 'Algorithmic problem solving focusing on strings, search, and dynamic programming.', focusAreas: ['String Manipulation', 'Hash Maps', 'Dynamic Programming'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Live coding with realistic scenarios (e.g., CSV parser, calendar reservation availability).', focusAreas: ['Array Processing', 'Interval Merging', 'Clean Code Implementation'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2', roundType: 'Technical', duration: '60 mins', description: 'Data structures, tree/graph traversals, and complexity optimization.', focusAreas: ['Graph Traversal', 'Recursion & Backtracking', 'Optimization'] },
      { roundNumber: 4, roundName: 'System Design / Web Architecture', roundType: 'System Design', duration: '60 mins', description: 'Design vacation rental search, booking reservation engine, or payment reconciliation.', focusAreas: ['Search Indexing', 'Cache Invalidation', 'Database Concurrency', 'Distributed Locks'] },
      { roundNumber: 5, roundName: 'Core Values & Culture Interview (2 Sessions)', roundType: 'Behavioral/HR', duration: '60 mins', description: 'Strict double-session cultural evaluation: Champion the Mission, Be a Host, Embrace the Adventure, Be a Cereal Entrepreneur.', focusAreas: ['Champion the Mission', 'Be a Host', 'Embrace the Adventure'] }
    ],
    officialResources: [
      { title: 'Airbnb Careers Portal', url: 'https://careers.airbnb.com', resourceType: 'Official Portal' },
      { title: 'Airbnb Tech Blog', url: 'https://medium.com/airbnb-engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Airbnb Listing Search with Spatial & Price Filters', 'Alien Dictionary Topological Order', 'Merge Overlapping Calendar Reservation Intervals'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Airbnb Careers', url: 'https://careers.airbnb.com' }],
    skills: ['Java', 'Ruby', 'React', 'TypeScript', 'GraphQL', 'System Design', 'Algorithms']
  },
  {
    name: 'Spotify',
    industry: 'Digital Music & Audio Streaming',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Stockholm, Sweden',
    locations: ['Stockholm, Sweden', 'London, UK', 'New York, USA', 'Boston, USA'],
    website: 'https://www.spotify.com',
    careersUrl: 'https://www.lifeatspotify.com',
    foundedYear: 2006,
    description: 'World most popular audio streaming subscription service with hundreds of millions of users across 180+ global markets.',
    majorProducts: ['Spotify Music App', 'Spotify Podcasts', 'Backstage (Developer Portal)', 'Discover Weekly Recommendation Engine'],
    techAreas: ['Java & Python Microservices', 'Cassandra & Cloud Bigtable', 'Event Delivery at Scale (GCP Pub/Sub)', 'Client-Side Audio Caching', 'Backstage Developer Platform'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Spotify Student Fellowships, Global Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Technical Screen (Live Coding)', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving in shared code editor with automated testing.', focusAreas: ['Arrays & HashMaps', 'Trees & Heaps', 'Code Readability'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 2', roundType: 'Technical', duration: '60 mins', description: 'Algorithmic optimization, strings, and recursion.', focusAreas: ['Dynamic Programming', 'Graph Traversal', 'Time Complexity'] },
      { roundNumber: 3, roundName: 'System Architecture & Audio Streaming', roundType: 'System Design', duration: '60 mins', description: 'Design audio streaming service, playlist sync across multiple devices, and real-time playback telemetry.', focusAreas: ['CDN Audio Caching', 'Data Streaming', 'NoSQL Data Modeling', 'WebSocket Sync'] },
      { roundNumber: 4, roundName: 'Values & Swedish Fika Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Controlled chaos, play as a band, autonomy with alignment, and feedback culture.', focusAreas: ['Passionate', 'Collaborative', 'Play as a Band', 'Innovative'] }
    ],
    officialResources: [
      { title: 'Life at Spotify Careers', url: 'https://www.lifeatspotify.com', resourceType: 'Official Portal' },
      { title: 'Spotify Engineering R&D Blog', url: 'https://engineering.atspotify.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Spotify Audio Streaming Service with Offline Caching', 'Find Median in Stream of Track Play Counts', 'Design Collaborative Real-Time Playlist Sync'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Spotify Careers', url: 'https://www.lifeatspotify.com' }],
    skills: ['Java', 'Python', 'System Design', 'Cassandra', 'GCP', 'Algorithms', 'Distributed Systems']
  },
  {
    name: 'Intuit',
    industry: 'Financial Software & Tax Technology',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Mountain View, California, USA',
    locations: ['Bengaluru, India', 'Mountain View, USA', 'San Diego, USA'],
    website: 'https://www.intuit.com',
    careersUrl: 'https://www.intuit.com/careers/',
    foundedYear: 1983,
    description: 'Global financial technology platform powering prosperity through TurboTax, QuickBooks, Credit Karma, and Mailchimp.',
    majorProducts: ['TurboTax', 'QuickBooks', 'Credit Karma', 'Mailchimp', 'Intuit GenStudio'],
    techAreas: ['Java / Spring Boot Microservices', 'React & Web Performance', 'AWS Cloud Native & Kubernetes', 'Financial Rules Engine', 'Machine Learning Fraud Detection'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Software Engineer 1 (₹18 - ₹26 LPA), Summer Internships across India and USA.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Challenge', roundType: 'OA', duration: '90 mins', description: '2-3 algorithmic problems on dynamic programming, trees, and hash maps.', focusAreas: ['Dynamic Programming', 'Binary Trees', 'Array Manipulation'] },
      { roundNumber: 2, roundName: 'Craft Demonstration / Machine Coding', roundType: 'Technical', duration: '90 mins', description: 'Live coding on an extensible problem verifying clean code, OOP, and unit tests.', focusAreas: ['Clean Code Principles', 'OOP Design', 'Unit Testing'] },
      { roundNumber: 3, roundName: 'Problem Solving & Algorithms', roundType: 'Technical', duration: '60 mins', description: 'Algorithmic complexity, recursion, and data structures.', focusAreas: ['Graphs', 'Heaps', 'Sliding Window'] },
      { roundNumber: 4, roundName: 'System Design & Financial Consistency', roundType: 'System Design', duration: '60 mins', description: 'Design financial invoicing, transaction aggregation, and resilient REST services.', focusAreas: ['Transactional Consistency', 'REST API Architecture', 'Database Sharding'] },
      { roundNumber: 5, roundName: 'Intuit Values & Leadership', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Integrity Without Compromise, Customer Obsession, Stronger Together, We Care and Give Back.', focusAreas: ['Integrity', 'Customer Obsession', 'Stronger Together'] }
    ],
    officialResources: [
      { title: 'Intuit Careers Portal', url: 'https://www.intuit.com/careers/', resourceType: 'Official Portal' },
      { title: 'Intuit Technology Blog', url: 'https://www.intuit.com/blog/technology/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Financial Invoice Reconciliation Service', 'Course Schedule II with Prerequisite Dependencies', 'Design Rate Limiter with Sliding Window Logs'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Intuit Careers', url: 'https://www.intuit.com/careers/' }],
    skills: ['Java', 'Spring Boot', 'React', 'AWS', 'System Design', 'Algorithms', 'SQL']
  },
  {
    name: 'PayPal',
    industry: 'Digital Payments & Commerce Solutions',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Fintech',
    headquarters: 'San Jose, California, USA',
    locations: ['Bengaluru, India', 'Chennai, India', 'Hyderabad, India', 'San Jose, USA'],
    website: 'https://www.paypal.com',
    careersUrl: 'https://careers.pypl.com',
    foundedYear: 1998,
    description: 'Pioneer of digital payments enabling commerce for merchants and consumers across 200+ markets worldwide with PayPal, Venmo, and Braintree.',
    majorProducts: ['PayPal Checkout & Wallet', 'Venmo', 'Braintree Payments', 'Xoom (Cross-Border Remittances)', 'PayPal Credit'],
    techAreas: ['High-Performance Java & Node.js', 'Distributed Ledger & Payment Switch Architecture', 'Kafka & Real-Time Fraud Prevention', 'Oracle & Couchbase NoSQL', 'PCI-DSS Compliance'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'Software Engineer 1 (₹16 - ₹24 LPA), University Campus Recruiting.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerRank)', roundType: 'OA', duration: '90 mins', description: '3 coding problems on arrays, dynamic programming, and strings.', focusAreas: ['Arrays & HashMaps', 'Dynamic Programming', 'String Processing'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving, edge case testing, and time complexity.', focusAreas: ['Binary Trees', 'Priority Queues', 'Clean Code'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Concurrency & LLD)', roundType: 'Technical', duration: '60 mins', description: 'Object-oriented design, multi-threading in Java, database transactions, and race conditions.', focusAreas: ['Multithreading & Concurrency', 'Low-Level Design Patterns', 'ACID Transactions'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design payment gateway integration, idempotent webhook processing, and transaction rollback handling.', focusAreas: ['Idempotency Keys', 'Event-Driven Architecture', 'Distributed Database Sharding'] },
      { roundNumber: 5, roundName: 'Behavioral & Culture Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Inclusion, innovation, collaboration, and high-integrity problem solving.', focusAreas: ['Integrity', 'Collaboration', 'Customer First'] }
    ],
    officialResources: [
      { title: 'PayPal Careers Portal', url: 'https://careers.pypl.com', resourceType: 'Official Portal' },
      { title: 'PayPal Technology Blog', url: 'https://medium.com/paypal-tech', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Webhook Notification Delivery Engine with Exponential Backoff', 'Top K Elements in Stream', 'Implement Thread-Safe Ring Buffer in Java'],
    verificationStatus: 'Verified',
    sources: [{ title: 'PayPal Careers', url: 'https://careers.pypl.com' }],
    skills: ['Java', 'Spring Boot', 'Node.js', 'System Design', 'Distributed Systems', 'Kafka', 'SQL']
  },
  {
    name: 'Stripe',
    industry: 'Financial Infrastructure & Developer Payments',
    companySize: 'Large',
    companyType: 'Private',
    hiringCategory: 'Fintech',
    headquarters: 'San Francisco, California, USA / Dublin, Ireland',
    locations: ['Bengaluru, India', 'San Francisco, USA', 'Dublin, Ireland', 'Seattle, USA', 'Singapore'],
    website: 'https://stripe.com',
    careersUrl: 'https://stripe.com/jobs',
    foundedYear: 2010,
    description: 'Financial infrastructure platform for the internet used by millions of businesses to accept payments, send payouts, and manage money online.',
    majorProducts: ['Stripe Payments', 'Stripe Billing & Subscriptions', 'Stripe Connect (Platforms & Marketplaces)', 'Stripe Radar (ML Fraud Detection)', 'Stripe Atlas'],
    techAreas: ['Ruby on Rails & Sorbet Typing', 'Java & Go High-Reliability Services', 'Kafka Event Streaming', 'Mongo, RocksDB & Citus PostgreSQL', 'World-Class Developer APIs'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data', 'Business and Product'],
    entryOpportunities: 'New Graduate Software Engineer (₹30 - ₹45 LPA), Summer Software Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Recruiter Screen & Coding Assessment', roundType: 'OA', duration: '60 mins', description: 'Practical coding assessment with real-world problems (e.g. rate limiter, log aggregator) in candidate preferred language.', focusAreas: ['Practical Problem Solving', 'Clean Readable Code', 'Data Structures'] },
      { roundNumber: 2, roundName: 'Practical Coding / Bug Squashing', roundType: 'Technical', duration: '60 mins', description: 'Candidate receives an existing codebase with failing test cases, tasked with diagnosing root causes and implementing fixes.', focusAreas: ['Debugging Complex Codebases', 'Reading Documentation', 'Writing Robust Tests'] },
      { roundNumber: 3, roundName: 'API Design & Extension', roundType: 'Technical', duration: '60 mins', description: 'Design clean, backward-compatible API contracts, error response structures, and idempotent parameters.', focusAreas: ['API Design Ergonomics', 'Idempotency', 'Error Codes & Pagination'] },
      { roundNumber: 4, roundName: 'System Architecture & High Availability', roundType: 'System Design', duration: '60 mins', description: 'Design financial infrastructure with zero downtime, five-nines availability, and transactional consistency.', focusAreas: ['Distributed Consistency', 'Event-Driven Sagas', 'Database Partitioning', 'Resilience Patterns'] },
      { roundNumber: 5, roundName: 'Hiring Manager & Operating Principles', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Operating principles: Move with urgency and focus, Think rigorously, Trust and amplify, Global optimism.', focusAreas: ['Macro Ambition / Micro Details', 'Rigor & Honesty', 'Urgency'] }
    ],
    officialResources: [
      { title: 'Stripe Jobs Portal', url: 'https://stripe.com/jobs', resourceType: 'Official Portal' },
      { title: 'Stripe Engineering Blog', url: 'https://stripe.com/blog/engineering', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Implement In-Memory Rate Limiter with Sliding Window', 'Debug and Extend Multi-Currency Transaction Ledger', 'Design Idempotent Payment Webhook Dispatcher with Dead Letter Queues'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Stripe Careers', url: 'https://stripe.com/jobs' }],
    skills: ['Ruby', 'Java', 'Go', 'System Design', 'API Design', 'Distributed Systems', 'PostgreSQL', 'Kafka']
  },
  {
    name: 'Booking.com',
    industry: 'Online Travel & Accommodations',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Amsterdam, Netherlands',
    locations: ['Bengaluru, India', 'Amsterdam, Netherlands', 'London, UK', 'Singapore'],
    website: 'https://www.booking.com',
    careersUrl: 'https://careers.booking.com',
    foundedYear: 1996,
    description: 'World leading digital travel platform making it easier for everyone to experience the world with accommodations, flights, and car rentals.',
    majorProducts: ['Booking.com Travel App', 'Partner Hub & Extranet', 'Price Finder & Recommendation Engine'],
    techAreas: ['Java / Spring Boot & Perl/Python', 'React & Web Performance', 'Kubernetes Cloud Microservices', 'MySQL Large-Scale Replication', 'A/B Experimentation at Scale'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure'],
    entryOpportunities: 'Graduate Software Engineer, Engineering Internships in Amsterdam and Bengaluru.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerRank)', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, arrays, and graph traversals.', focusAreas: ['Array Manipulations', 'Graph Traversal', 'Dynamic Programming'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on clean syntax, test cases, and Big-O efficiency.', focusAreas: ['Binary Trees', 'Priority Queues', 'Time Complexity'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2 (LLD & Concurrency)', roundType: 'Technical', duration: '60 mins', description: 'Low-level design, threading, database transactions, and race conditions.', focusAreas: ['Low-Level Design Patterns', 'Multithreading', 'ACID Transactions'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design hotel search and real-time inventory booking engine under peak travel season load.', focusAreas: ['Database Sharding', 'Cache Invalidation', 'Geo-spatial Search', 'A/B Testing Pipelines'] },
      { roundNumber: 5, roundName: 'Behavioral & Culture Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Data-driven mindset, experimental curiosity, and collaboration in multi-cultural teams.', focusAreas: ['Data-Driven Decision Making', 'Curiosity', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'Booking.com Careers Portal', url: 'https://careers.booking.com', resourceType: 'Official Portal' },
      { title: 'Booking.com Tech Blog', url: 'https://medium.com/booking-com-development', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Hotel Room Booking Engine with Overbooking Prevention', 'Merge Overlapping Reservation Intervals', 'Find Common Ancestor in Hotel Category Tree'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Booking.com Careers', url: 'https://careers.booking.com' }],
    skills: ['Java', 'Python', 'React', 'System Design', 'MySQL', 'Kubernetes', 'Algorithms']
  },
  {
    name: 'Arm',
    industry: 'Semiconductor IP & Processor Architecture',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Cambridge, UK',
    locations: ['Bengaluru, India', 'Noida, India', 'Cambridge, UK', 'Austin, USA', 'San Jose, USA'],
    website: 'https://www.arm.com',
    careersUrl: 'https://careers.arm.com',
    foundedYear: 1990,
    description: 'World leader in semiconductor IP, architecting the CPU and GPU designs powering over 280 billion chips across smartphones, data centers, and IoT.',
    majorProducts: ['Arm Cortex CPUs', 'Arm Immortalis / Mali GPUs', 'Arm Neoverse Data Center CPUs', 'Arm Architecture (ARMv8, ARMv9)', 'Keil MDK'],
    techAreas: ['RISC Processor Architecture', 'Assembly & Low-Level C/C++', 'Compilers (LLVM / GCC Backends)', 'Hardware Verification (Verilog/SystemVerilog)', 'Linux Kernel ARM Porting'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering', 'Computer Science and Data'],
    entryOpportunities: 'Graduate Software Engineer (₹14 - ₹20 LPA), Graduate Hardware Engineer, Summer Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Technical Assessment', roundType: 'OA', duration: '90 mins', description: 'Computer Architecture, C language pointers, bitwise math, and logic design.', focusAreas: ['Pointers & Memory Layout', 'Bit Manipulation', 'Pipeline Hazards & Caches'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (C & Microarchitecture)', roundType: 'Technical', duration: '60 mins', description: 'C programming depth, volatile/const, assembly instructions, and cache coherency.', focusAreas: ['C Language Depth', 'Assembly & Machine Instructions', 'Cache Memory Models'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Algorithms & Data Structures)', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving, tree traversals, and bitwise optimization.', focusAreas: ['Bit Manipulation Algorithms', 'Binary Trees', 'Optimization'] },
      { roundNumber: 4, roundName: 'Managerial & Core Values', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Core beliefs: We not me, Passion for progress, Be your brilliant self.', focusAreas: ['We Not Me', 'Passion for Progress', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'Arm Careers Portal', url: 'https://careers.arm.com', resourceType: 'Official Portal' },
      { title: 'Arm Community Developer Hub', url: 'https://community.arm.com/', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Implement Count Set Bits in 32-bit Integer in O(1)', 'Explain Out-of-Order Execution and Branch Prediction', 'Detect Endianness of Processor in C'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Arm Careers', url: 'https://careers.arm.com' }],
    skills: ['C', 'C++', 'Computer Architecture', 'Assembly', 'Embedded Systems', 'Compilers', 'Linux']
  },
  {
    name: 'AMD',
    industry: 'High-Performance Semiconductors & Graphics',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Santa Clara, California, USA',
    locations: ['Bengaluru, India', 'Hyderabad, India', 'Santa Clara, USA', 'Austin, USA'],
    website: 'https://www.amd.com',
    careersUrl: 'https://www.amd.com/en/corporate/careers.html',
    foundedYear: 1969,
    description: 'Semiconductor powerhouse driving high-performance computing, graphics, and visualization technologies with Ryzen CPUs, EPYC server chips, and Radeon GPUs.',
    majorProducts: ['AMD Ryzen Processors', 'AMD EPYC Server CPUs', 'AMD Radeon & Instinct AI Accelerators (MI300)', 'ROCm Open Software Ecosystem', 'Xilinx FPGAs'],
    techAreas: ['x86 CPU & Chiplet Architecture', 'GPU Computing (ROCm)', 'Compilers & Kernel Drivers', 'C/C++ High Performance', 'Silicon Validation & Testing'],
    commonJobFamilies: ['Software Development', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Graduate Silicon / Software Engineer (₹14 - ₹22 LPA), Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Technical Assessment', roundType: 'OA', duration: '90 mins', description: 'Computer Architecture, C language pointers, bitwise math, and data structures.', focusAreas: ['Pointers & Dynamic Memory', 'Bit Manipulation', 'Pipeline Hazards'] },
      { roundNumber: 2, roundName: 'Technical Round 1 (C/C++ & OS)', roundType: 'Technical', duration: '60 mins', description: 'Memory management, pointers, multi-threading, CPU cache hierarchy, and assembly.', focusAreas: ['Multithreading & Semaphores', 'Cache Hierarchy', 'C++ STL'] },
      { roundNumber: 3, roundName: 'Technical Round 2 (Algorithms & Architecture)', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving, bit manipulation, and device driver concepts.', focusAreas: ['Bit Manipulation Algorithms', 'Tree & Graph Traversal', 'Device Drivers'] },
      { roundNumber: 4, roundName: 'HR & Culture', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Team execution, passion for extreme computing hardware, and collaborative ownership.', focusAreas: ['Teamwork', 'Ownership', 'Passion for Technology'] }
    ],
    officialResources: [
      { title: 'AMD Careers Portal', url: 'https://www.amd.com/en/corporate/careers.html', resourceType: 'Official Portal' },
      { title: 'AMD Developer Hub', url: 'https://www.amd.com/en/developer.html', resourceType: 'Practice Portal' }
    ],
    reportedTopics: ['Explain Cache Invalidation & Snooping Protocols (MESI)', 'Reverse Bits in Unsigned Integer', 'Implement Thread-Safe Ring Buffer in C++'],
    verificationStatus: 'Verified',
    sources: [{ title: 'AMD Careers', url: 'https://www.amd.com/en/corporate/careers.html' }],
    skills: ['C', 'C++', 'Computer Architecture', 'Linux Drivers', 'Operating Systems', 'Data Structures']
  },
  {
    name: 'LinkedIn',
    industry: 'Professional Social Network & Enterprise Cloud',
    companySize: 'Enterprise',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Sunnyvale, California, USA',
    locations: ['Bengaluru, India', 'Sunnyvale, USA', 'Mountain View, USA', 'Dublin, Ireland'],
    website: 'https://www.linkedin.com',
    careersUrl: 'https://careers.linkedin.com',
    foundedYear: 2003,
    description: 'World largest professional network connecting over 1 billion members worldwide, driving economic opportunity with economic graph data, hiring, and learning.',
    majorProducts: ['LinkedIn Professional Platform', 'LinkedIn Recruiter & Talent Solutions', 'LinkedIn Learning', 'Apache Kafka (Originated)', 'Apache Pinot (Originated)'],
    techAreas: ['High-Scale Java & Scala Services', 'Apache Kafka Distributed Messaging', 'Apache Pinot Real-Time OLAP', 'GraphQL & Rest.li Services', 'Ember.js & React'],
    commonJobFamilies: ['Software Development', 'Computer Science and Data', 'Cloud and Infrastructure', 'Business and Product'],
    entryOpportunities: 'Software Engineer Entry Level (₹24 - ₹38 LPA), Summer SWE Internships in Bengaluru and Sunnyvale.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Online Coding Assessment (HackerRank)', roundType: 'OA', duration: '90 mins', description: '3 algorithmic problems on dynamic programming, trees, and graphs.', focusAreas: ['Dynamic Programming', 'Graph BFS/DFS', 'Binary Trees'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 1', roundType: 'Technical', duration: '60 mins', description: 'Data structures problem solving with emphasis on clean code, edge cases, and time complexity.', focusAreas: ['Data Structures', 'Trees & Heaps', 'Clean Coding'] },
      { roundNumber: 3, roundName: 'Technical Coding Round 2 (Algorithms & Concurrency)', roundType: 'Technical', duration: '60 mins', description: 'Algorithmic optimization, recursion, and concurrency in multi-threaded environments.', focusAreas: ['Multithreading', 'Graph Algorithms', 'Complexity Proofs'] },
      { roundNumber: 4, roundName: 'System Architecture & High Concurrency', roundType: 'System Design', duration: '60 mins', description: 'Design large-scale social graph services (e.g., 2nd-degree connection lookup, feed generation, real-time messaging).', focusAreas: ['Graph Traversal at Scale', 'Kafka Event Streaming', 'NoSQL & Caching', 'Real-Time OLAP (Pinot)'] },
      { roundNumber: 5, roundName: 'Host Manager & Cultural Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'LinkedIn culture and values: Transformation, Integrity, Collaboration, Humor, Results.', focusAreas: ['Transformation', 'Integrity', 'Collaboration'] }
    ],
    officialResources: [
      { title: 'LinkedIn Careers Portal', url: 'https://careers.linkedin.com', resourceType: 'Official Portal' },
      { title: 'LinkedIn Engineering Blog', url: 'https://engineering.linkedin.com/blog', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Find 2nd Degree Connections in Social Graph', 'Design Distributed Rate Limiter Supporting 200k RPS', 'Design In-Memory Key-Value Store with Snapshotting'],
    verificationStatus: 'Verified',
    sources: [{ title: 'LinkedIn Careers', url: 'https://careers.linkedin.com' }],
    skills: ['Java', 'Distributed Systems', 'Kafka', 'System Design', 'Algorithms', 'SQL', 'Data Structures']
  },
  {
    name: 'Datadog',
    industry: 'Cloud Monitoring, Observability & Security',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Cloud and Infrastructure',
    headquarters: 'New York, USA',
    locations: ['New York, USA', 'Paris, France', 'Dublin, Ireland', 'Remote'],
    website: 'https://www.datadoghq.com',
    careersUrl: 'https://careers.datadoghq.com',
    foundedYear: 2010,
    description: 'Essential monitoring and security platform for cloud applications, providing infrastructure monitoring, APM, log management, and security analysis.',
    majorProducts: ['Datadog Infrastructure Monitoring', 'Datadog APM & Distributed Tracing', 'Datadog Log Management', 'Cloud SIEM', 'Continuous Profiler'],
    techAreas: ['Go / Golang & Python', 'High-Throughput Time-Series Databases', 'Kafka & Streaming Telemetry', 'eBPF Kernel Probing', 'Kubernetes Cloud Native'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Testing and Specialized Engineering'],
    entryOpportunities: 'Software Engineer Graduate, Systems Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Technical Coding Screen', roundType: 'Technical', duration: '60 mins', description: 'Data structures and practical systems problem solving in Go or Python.', focusAreas: ['Hash Maps', 'Interval Trees', 'System Programming Basics'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 2 (Algorithms)', roundType: 'Technical', duration: '60 mins', description: 'Algorithmic problem solving with strict space/time complexity analysis.', focusAreas: ['Algorithms', 'Sliding Window', 'Heaps'] },
      { roundNumber: 3, roundName: 'Systems Architecture & Telemetry Pipeline', roundType: 'System Design', duration: '60 mins', description: 'Design real-time metrics ingestion pipeline supporting millions of events per second with low latency.', focusAreas: ['Time-Series Databases', 'Kafka Streaming', 'Aggregation & Rollups', 'Backpressure'] },
      { roundNumber: 4, roundName: 'Values & Team Fit', roundType: 'Behavioral/HR', duration: '45 mins', description: 'Continuous improvement, high agency, pragmatic engineering, and customer focus.', focusAreas: ['Pragmatic Engineering', 'Customer Focus', 'High Agency'] }
    ],
    officialResources: [
      { title: 'Datadog Careers Portal', url: 'https://careers.datadoghq.com', resourceType: 'Official Portal' },
      { title: 'Datadog Engineering Research Blog', url: 'https://www.datadoghq.com/blog/engineering/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Time-Series Aggregator with Sliding Window Buckets', 'Implement Token Bucket Rate Limiter with Lock-Free Atomicity', 'Explain eBPF Kernel Probing Mechanisms'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Datadog Careers', url: 'https://careers.datadoghq.com' }],
    skills: ['Go', 'Python', 'System Design', 'Kubernetes', 'Distributed Systems', 'Kafka', 'Linux']
  },
  {
    name: 'Netflix',
    industry: 'Entertainment Streaming & Media Technology',
    companySize: 'Large',
    companyType: 'Public',
    hiringCategory: 'Product Technology',
    headquarters: 'Los Gatos, California, USA',
    locations: ['Los Gatos, USA', 'Los Angeles, USA', 'Amsterdam, Netherlands', 'Tokyo, Japan'],
    website: 'https://www.netflix.com',
    careersUrl: 'https://jobs.netflix.com',
    foundedYear: 1997,
    description: 'World leading streaming entertainment service with over 270 million paid memberships in over 190 countries, pioneer of chaos engineering and microservice resilience.',
    majorProducts: ['Netflix Streaming Platform', 'Open Connect Content Delivery Network', 'Chaos Monkey / Simian Army', 'Spinnaker CD (Originated)'],
    techAreas: ['High-Performance Java & Spring Boot', 'Open Connect Appliances (FreeBSD/Nginx)', 'Microservices Architecture & Resilience4j', 'Cassandra & EVCache Distributed Storage', 'Machine Learning Personalization'],
    commonJobFamilies: ['Software Development', 'Cloud and Infrastructure', 'Computer Science and Data'],
    entryOpportunities: 'New College Graduate Software Engineer Program, Summer Engineering Internships.',
    interviewStages: [
      { roundNumber: 1, roundName: 'Technical Screen (Live Coding)', roundType: 'Technical', duration: '60 mins', description: 'Algorithmic problem solving and data structures in Java or Python.', focusAreas: ['Algorithms', 'Trees & Graphs', 'Clean Code Implementation'] },
      { roundNumber: 2, roundName: 'Technical Coding Round 2', roundType: 'Technical', duration: '60 mins', description: 'Advanced problem solving, concurrency, and time/space optimization.', focusAreas: ['Concurrency & Locks', 'Dynamic Programming', 'Complexity Proofs'] },
      { roundNumber: 3, roundName: 'Distributed System Architecture', roundType: 'System Design', duration: '60 mins', description: 'Design global video streaming, CDN cache placement, and fault-tolerant microservices.', focusAreas: ['CDN Cache Hierarchy', 'Chaos Engineering & Circuit Breakers', 'NoSQL Data Modeling', 'Global Disaster Recovery'] },
      { roundNumber: 4, roundName: 'Culture & High Performance (2 Sessions)', roundType: 'Behavioral/HR', duration: '90 mins', description: 'Strict focus on Netflix Culture Memo: Freedom and Responsibility, Context Not Control, High Performance, Highly Aligned Loosely Coupled.', focusAreas: ['Freedom and Responsibility', 'Context Not Control', 'High Performance'] }
    ],
    officialResources: [
      { title: 'Netflix Jobs Portal', url: 'https://jobs.netflix.com', resourceType: 'Official Portal' },
      { title: 'Netflix TechBlog on Medium', url: 'https://netflixtechblog.com/', resourceType: 'Engineering Blog' }
    ],
    reportedTopics: ['Design Global Video Streaming with CDN Caching', 'Design Microservice Circuit Breaker with Exponential Backoff', 'Topological Sort for Media Asset Encoding Pipeline'],
    verificationStatus: 'Verified',
    sources: [{ title: 'Netflix Jobs', url: 'https://jobs.netflix.com' }],
    skills: ['Java', 'Spring Boot', 'System Design', 'Distributed Systems', 'Microservices', 'Cassandra', 'AWS']
  }
];

module.exports = companiesPart3;
