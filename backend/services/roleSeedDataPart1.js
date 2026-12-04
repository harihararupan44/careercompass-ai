/**
 * CareerCompass AI - Role Knowledge Base (Part 1)
 * Job Family: Software Development (12 Roles)
 */

const softwareDevelopmentRoles = [
  {
    title: 'Java Developer',
    jobFamily: 'Software Development',
    overview: 'Designs, develops, and maintains high-throughput enterprise backend services, microservices, and distributed applications using the Java platform and Spring ecosystem.',
    responsibilities: [
      'Architect robust server-side applications using Java 17/21 and Spring Boot',
      'Build scalable RESTful and gRPC microservice APIs',
      'Optimize relational databases (PostgreSQL/MySQL) with JPA/Hibernate indexing and caching',
      'Write clean, modular unit and integration tests using JUnit 5 and Mockito',
      'Profile JVM performance, garbage collection tuning, and memory heap dumps'
    ],
    requiredSkills: ['Java', 'Spring Boot', 'REST APIs', 'SQL', 'Hibernate / JPA', 'OOP Principles', 'Git'],
    preferredSkills: ['Microservices', 'Docker', 'Kubernetes', 'Apache Kafka', 'Redis Caching', 'AWS'],
    coreFundamentals: ['Object-Oriented Design', 'JVM Architecture & Memory Model (JMM)', 'Java Collections Framework', 'Multithreading & Concurrency', 'Exception Handling', 'ACID Transactions'],
    toolsAndTechnologies: ['IntelliJ IDEA', 'Maven / Gradle', 'PostgreSQL', 'Docker', 'Postman', 'Git'],
    competencyLevels: {
      beginner: {
        description: 'Solid command of core Java syntax, OOP pillars, basic collections, and simple Spring Boot CRUD services.',
        expectations: ['Explain OOP principles with clean code', 'Use ArrayList, HashMap, and HashSet appropriately', 'Build and test simple Spring Boot REST APIs with Spring Data JPA', 'Write basic SQL queries and joins'],
        targetYOE: '0-2 YOE'
      },
      intermediate: {
        description: 'Autonomous development of multi-service Spring Boot architectures, custom exception handling, thread pools, and database performance tuning.',
        expectations: ['Implement asynchronous tasks and thread pools using CompletableFuture and ExecutorService', 'Design scalable relational schemas with optimal indexing and query optimization', 'Integrate Kafka message brokers and Redis caching tiers', 'Implement Spring Security and JWT authentication'],
        targetYOE: '2-5 YOE'
      },
      advanced: {
        description: 'Mastery of JVM internals, garbage collection tuning (G1, ZGC), virtual threads (Project Loom), high-scale distributed consensus, and zero-downtime deployments.',
        expectations: ['Diagnose production memory leaks using jcmd and Eclipse MAT', 'Eliminate lock contention using CAS and lock-free concurrency algorithms', 'Architect distributed microservices with resilience patterns (Circuit Breaker, Saga)', 'Guide architectural decisions and mentor engineering teams'],
        targetYOE: '5+ YOE'
      }
    },
    commonInterviewTopics: ['Java Collections Internal Implementation (HashMap, ConcurrentHashMap)', 'JVM Memory Management & Garbage Collection Algorithms', 'Spring Boot Dependency Injection & Bean Lifecycles', 'Multithreading, Volatile & Synchronization', 'Database Indexing & Hibernate N+1 Problem'],
    sampleQuestions: [
      {
        question: 'How does a HashMap work internally in Java 8, and what happens when hash collisions occur?',
        difficulty: 'Beginner',
        topic: 'Collections Framework',
        expectedPoints: ['Array of Node buckets indexed by hash', 'Linked list chaining on collision', 'Treeification to Red-Black Tree when bucket exceeds 8 and capacity >= 64', 'Time complexity O(1) average vs O(log n) worst case'],
        explanation: 'In Java 8, HashMap uses an array of Node buckets indexed by (n - 1) & hash. Collisions chain via linked lists until the bucket exceeds 8 entries and total table capacity is at least 64, converting to a Red-Black Tree for O(log n) lookup.',
        followUp: 'How does ConcurrentHashMap achieve thread safety without locking the entire table?'
      },
      {
        question: 'Explain the difference between Virtual Threads (Project Loom) in Java 21 and traditional Platform Threads.',
        difficulty: 'Advanced',
        topic: 'JVM Concurrency',
        expectedPoints: ['Platform threads map 1:1 to OS kernel threads', 'Virtual threads are lightweight user-mode threads scheduled by the JVM', 'Continuations unmount when blocking on I/O', 'Carrier thread pinning during synchronized blocks or native calls'],
        explanation: 'Platform threads are heavy OS kernel threads with fixed stack allocation. Virtual threads are lightweight user-space threads managed by the JVM runtime. When a virtual thread blocks on I/O, the continuation unmounts from its carrier platform thread, allowing high throughput with millions of concurrent tasks.',
        followUp: 'What causes carrier thread pinning and how do you avoid it?'
      }
    ],
    codingPracticeAreas: ['Arrays & HashMaps', 'Two Pointers & Sliding Window', 'Binary Trees & Traversals', 'Graphs (BFS/DFS)', 'Priority Queues'],
    practicalProjects: [
      { title: 'Distributed Task Scheduler Service', description: 'Spring Boot microservice that executes scheduled cron jobs with Redis distributed locks and Kafka execution telemetry.', suggestedTech: ['Java 21', 'Spring Boot', 'Redis', 'PostgreSQL', 'Kafka'], keyFeatures: ['Cron scheduling', 'Distributed Redlock', 'Dead letter queue retry'] },
      { title: 'E-Commerce Order & Inventory Engine', description: 'Resilient transactional order management system with pessimistic inventory locking and idempotency key deduplication.', suggestedTech: ['Java', 'Spring Data JPA', 'PostgreSQL', 'Docker'], keyFeatures: ['Pessimistic DB lock', 'Idempotent webhook endpoint', 'Audit log'] }
    ],
    scenarioQuestions: ['How would you diagnose and fix a sudden CPU spike and OutOfMemoryError in a production Spring Boot service?', 'How do you prevent duplicate payment processing if a client retries an API call during network failure?'],
    behavioralQuestions: ['Describe a time you discovered a critical bug in production. How did you handle communication, rollback, and root-cause remediation?', 'How do you handle disagreements with senior architects regarding database choice or code conventions?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Java Foundations & OOP', duration: 'Weeks 1-2', topics: ['Java syntax, types, and memory layout', 'Collections Framework internals (HashMap, ArrayList)', 'Multithreading basics (Threads, Runnable, synchronized)'], milestones: ['Implement custom HashMap and LinkedList from scratch', 'Solve 25 LeetCode Java problems'] },
      { phase: 'Phase 2: Spring Boot & Data Persistence', duration: 'Weeks 3-4', topics: ['Spring Boot IoC, Dependency Injection, and Bean Scopes', 'Spring Data JPA, Hibernate, and N+1 query optimization', 'RESTful API standards and validation'], milestones: ['Build a production-grade CRUD microservice with PostgreSQL and Docker', 'Write comprehensive JUnit/Mockito test suites'] },
      { phase: 'Phase 3: High Scale & System Architecture', duration: 'Weeks 5-6', topics: ['JVM internals, GC tuning, and Virtual Threads', 'Kafka event streaming and Redis caching', 'Low-level design patterns (Factory, Strategy, Observer)'], milestones: ['Complete 5 full-length mock interviews on CareerCompass AI', 'Design and present an end-to-end distributed system'] }
    ],
    relatedRoles: ['Backend Developer', 'Full Stack Developer', 'Software Engineer', 'Solutions Architect'],
    transferableSkills: ['Object-Oriented Design', 'Relational Database Optimization', 'REST API Architecture', 'Concurrency & Multithreading'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Python Developer',
    jobFamily: 'Software Development',
    overview: 'Develops robust backend web applications, data processing pipelines, automation frameworks, and AI integrations using Python and modern web frameworks like FastAPI and Django.',
    responsibilities: ['Build high-performance REST APIs with FastAPI or Django', 'Design asynchronous workers using Celery and Redis', 'Write automated tests using pytest and mock libraries', 'Integrate relational and NoSQL databases with SQLAlchemy / Django ORM', 'Optimize Python memory footprint, generator pipelines, and multiprocessing'],
    requiredSkills: ['Python', 'FastAPI or Django', 'SQL', 'REST APIs', 'Git', 'Data Structures'],
    preferredSkills: ['Celery', 'Docker', 'Redis', 'PostgreSQL', 'Asyncio', 'AWS / Cloud'],
    coreFundamentals: ['Python Data Model & Dunder Methods', 'Generators & Iterators', 'Decorators & Closures', 'Global Interpreter Lock (GIL)', 'Asyncio Event Loop', 'Memory Management & Garbage Collection'],
    toolsAndTechnologies: ['VS Code / PyCharm', 'pytest', 'Docker', 'Poetry / pipenv', 'PostgreSQL', 'Redis'],
    competencyLevels: {
      beginner: { description: 'Strong understanding of Python syntax, data types (lists, dicts, tuples, sets), list comprehensions, and building basic Flask/FastAPI APIs.', expectations: ['Write idiomatic Pythonic code following PEP 8', 'Build CRUD endpoints with FastAPI and Pydantic', 'Perform basic database queries with SQL or ORM'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficiency in asynchronous Python, Celery task queues, database connection pooling, Dockerization, and pytest suites.', expectations: ['Implement async endpoints with asyncio and aiohttp', 'Design background job processing with Celery and Redis', 'Optimize database queries and resolve N+1 ORM issues'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of GIL implications, C extensions, multiprocessing, high-throughput ASGI architectures, and distributed microservices.', expectations: ['Architect high-concurrency microservices handling 20k+ RPS', 'Profile memory and CPU bottlenecks with cProfile and tracemalloc', 'Mentor junior developers and establish CI/CD quality gates'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['GIL (Global Interpreter Lock) & Multiprocessing vs Multithreading', 'Generators, Yield & Memory Efficiency', 'Decorators & Lexical Closures', 'FastAPI vs Django Trade-offs', 'Asyncio Event Loop Mechanics'],
    sampleQuestions: [
      {
        question: 'What is the Global Interpreter Lock (GIL) in CPython and how does it impact CPU-bound versus I/O-bound tasks?',
        difficulty: 'Intermediate',
        topic: 'Python Internals',
        expectedPoints: ['Mutex preventing multiple native threads from executing Python bytecode simultaneously', 'Limits single-process multithreading on multi-core CPUs for CPU-bound tasks', 'I/O-bound tasks release the GIL during network/disk operations', 'Multiprocessing or C-extensions bypass the GIL for CPU-bound workloads'],
        explanation: 'The GIL is a mutex in CPython that ensures only one thread executes Python bytecode at a time. For I/O-bound tasks, threads release the GIL while waiting on sockets, making multithreading or asyncio effective. For CPU-bound tasks, developers use multiprocessing or C extensions to leverage multiple cores.',
        followUp: 'How does Python 3.13 free-threaded mode (PEP 703) change this dynamic?'
      }
    ],
    codingPracticeAreas: ['Hash Maps & Sets', 'String Manipulation', 'Two Pointers', 'Binary Search', 'Dynamic Programming'],
    practicalProjects: [{ title: 'Real-Time Webhook Processing Engine', description: 'FastAPI service that ingests thousands of events per second and offloads to Celery workers with Redis idempotency.', suggestedTech: ['Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL'], keyFeatures: ['Async ingestion', 'Retry queue', 'Rate limiting'] }],
    scenarioQuestions: ['How would you process a 50GB CSV file on a machine with only 4GB of RAM using Python?'],
    behavioralQuestions: ['Describe how you advocated for code readability and type hinting on a team resistant to strict type annotations.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Pythonic Foundations', duration: 'Weeks 1-2', topics: ['Data structures, comprehensions, and generators', 'Decorators, closures, and dunder methods', 'LeetCode algorithmic problem solving in Python'], milestones: ['Solve 30 LeetCode problems', 'Build custom decorator and generator pipeline'] },
      { phase: 'Phase 2: Modern Web Frameworks & Async', duration: 'Weeks 3-4', topics: ['FastAPI, Pydantic, and dependency injection', 'Asyncio event loop and asynchronous database drivers', 'Celery background workers and Redis caching'], milestones: ['Deploy an asynchronous FastAPI service to Docker', 'Achieve 90%+ test coverage with pytest'] },
      { phase: 'Phase 3: Production Scale & Architecture', duration: 'Weeks 5-6', topics: ['CPython internals, GIL, and multiprocessing', 'System design of distributed task queues', 'Mock interview simulations on CareerCompass AI'], milestones: ['Complete 5 mock interviews', 'Present architecture design for real-time telemetry ingestion'] }
    ],
    relatedRoles: ['Backend Developer', 'Data Engineer', 'Machine Learning Engineer', 'Software Engineer'],
    transferableSkills: ['API Architecture', 'Asynchronous Programming', 'Scripting & Automation', 'Database Optimization'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'C++ Developer',
    jobFamily: 'Software Development',
    overview: 'Engineers high-performance, low-latency applications in game engines, operating systems, finance/HFT, embedded systems, and networking using Modern C++ (C++17/20).',
    responsibilities: ['Write high-throughput, low-latency C++ code with strict memory safety', 'Implement custom data structures, allocators, and lock-free algorithms', 'Profile cache misses, instruction pipelining, and CPU bottlenecks', 'Collaborate with hardware and system engineers to ensure real-time performance guarantees'],
    requiredSkills: ['C++', 'Modern C++ (17/20)', 'Data Structures & Algorithms', 'Memory Management (RAII, Smart Pointers)', 'STL', 'Multi-threading', 'Linux'],
    preferredSkills: ['Template Metaprogramming', 'Valgrind / GDB', 'CMake', 'Network Programming (Sockets)', 'Lock-Free Data Structures', 'CUDA'],
    coreFundamentals: ['RAII (Resource Acquisition Is Initialization)', 'Move Semantics & Rvalue References', 'Pointers & Dynamic Memory', 'Memory Layout & Cache Locality', 'Concurrency & Atomics', 'Virtual Functions & VTable'],
    toolsAndTechnologies: ['GCC / Clang', 'CMake', 'GDB / LLDB', 'Valgrind / AddressSanitizer', 'Linux', 'Git'],
    competencyLevels: {
      beginner: { description: 'Strong grasp of C++ syntax, pointers, references, RAII, STL containers, and basic algorithmic problem solving.', expectations: ['Implement algorithms using vector, map, and unordered_map', 'Manage dynamic memory using unique_ptr and shared_ptr', 'Understand virtual functions and basic class inheritance'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Modern C++ expertise (move semantics, lambda expressions, smart pointers, custom allocators, POSIX multithreading).', expectations: ['Use std::move and forward effectively to avoid deep copies', 'Build multi-threaded producer-consumer queues using std::mutex and std::condition_variable', 'Debug memory corruption using ASan and Valgrind'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Deep low-latency engineering, template metaprogramming, lock-free ring buffers, cache-line optimization, and SIMD instructions.', expectations: ['Design zero-copy network serialization protocols', 'Eliminate false sharing in multi-core caches', 'Optimize hot loops with compiler intrinsics and assembly inspection'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Smart Pointers (unique_ptr, shared_ptr, weak_ptr) & Custom Deleters', 'Move Semantics, Rvalues & std::forward', 'Virtual Table (vptr & vtable) Mechanics', 'Lock-Free Programming & Memory Barriers', 'Cache Locality & Structure Padding'],
    sampleQuestions: [
      {
        question: 'Explain move semantics and rvalue references (&&) introduced in C++11, and how std::move enables performance optimization.',
        difficulty: 'Intermediate',
        topic: 'Modern C++',
        expectedPoints: ['Rvalue references bind to temporary objects', 'Move constructor transfers ownership of resources without deep copying', 'std::move casts an lvalue to an rvalue', 'Leaves the moved-from object in a valid but unspecified state'],
        explanation: 'Move semantics eliminate costly deep copies when temporary objects are passed or returned. An rvalue reference (Type&&) allows the receiving object to steal pointers and internal buffers rather than reallocating memory. std::move performs an unconditional static_cast to an rvalue reference.',
        followUp: 'Why does std::move not actually move anything by itself?'
      }
    ],
    codingPracticeAreas: ['Arrays & Matrix Math', 'Trees & Heaps', 'Bit Manipulation', 'Graph Shortest Paths', 'Sliding Window'],
    practicalProjects: [{ title: 'High-Performance In-Memory Ring Buffer', description: 'Lock-free single-producer single-consumer circular queue utilizing atomic load/store with acquire-release memory order.', suggestedTech: ['Modern C++20', 'std::atomic', 'CMake', 'GTest'], keyFeatures: ['Zero allocations on push/pop', 'Cache-line aligned padding', 'Benchmark suite'] }],
    scenarioQuestions: ['How would you eliminate false sharing in a multi-threaded C++ counter array where each core updates its own index?'],
    behavioralQuestions: ['Tell me about a challenging memory leak or race condition you debugged under a tight production release deadline.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Modern C++ Core', duration: 'Weeks 1-2', topics: ['RAII, Smart Pointers, and Move Semantics', 'STL Containers and Algorithmic Complexity', 'Object-Oriented Design and VTable mechanics'], milestones: ['Solve 35 LeetCode problems in C++', 'Implement custom smart pointer class'] },
      { phase: 'Phase 2: Concurrency & System Programming', duration: 'Weeks 3-4', topics: ['std::thread, mutex, condition_variable, and atomics', 'POSIX Socket programming and memory-mapped files', 'Debugging tools: GDB, Valgrind, AddressSanitizer'], milestones: ['Build a multi-threaded TCP server in C++', 'Profile and eliminate memory leaks with Valgrind'] },
      { phase: 'Phase 3: Low Latency & High Performance', duration: 'Weeks 5-6', topics: ['Cache locality, data-oriented design, and false sharing', 'Lock-free algorithms and acquire-release semantics', 'Mock interviews on CareerCompass AI'], milestones: ['Complete 5 mock interviews', 'Benchmark lock-free ring buffer against mutex queue'] }
    ],
    relatedRoles: ['Embedded Systems Engineer', 'Firmware Engineer', 'Software Engineer', 'Performance Test Engineer'],
    transferableSkills: ['Low-Level Memory Management', 'High-Performance Computing', 'Algorithm Optimization', 'Concurrent Systems'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Software Engineer',
    jobFamily: 'Software Development',
    overview: 'Generalist software engineer proficient in building scalable software systems, writing high-quality code across languages, designing modular architectures, and collaborating cross-functionally.',
    responsibilities: ['Design and build reliable software components and web services', 'Write maintainable code with thorough unit and integration test suites', 'Participate in peer code reviews and architectural discussions', 'Debug production incidents and implement preventative safeguards'],
    requiredSkills: ['Data Structures & Algorithms', 'Any Core Language (Java/Python/C++/Go)', 'System Design Basics', 'SQL / Relational Databases', 'Git', 'OOP / Design Patterns'],
    preferredSkills: ['Cloud Platforms (AWS/GCP/Azure)', 'Docker & Containers', 'CI/CD Pipelines', 'Distributed Systems'],
    coreFundamentals: ['Algorithm Complexity (Big-O)', 'Data Structures (Arrays, Lists, Trees, Graphs, Hash Maps)', 'Object-Oriented & Modular Design', 'Database Normalization & Transactions', 'Networking Basics (HTTP, TCP/IP)'],
    toolsAndTechnologies: ['Git & GitHub', 'Docker', 'Postman', 'Linux CLI', 'VS Code / IntelliJ'],
    competencyLevels: {
      beginner: { description: 'Entry-level SWE capable of solving algorithmic problems, writing clean functions, and implementing features under guidance.', expectations: ['Solve medium LeetCode problems with clean syntax', 'Build simple REST APIs with database persistence', 'Follow git branching workflows and write unit tests'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Autonomous engineer capable of designing feature modules, driving code reviews, and resolving ambiguous requirements.', expectations: ['Design relational and NoSQL data models for scale', 'Implement clean API interfaces and asynchronous message workflows', 'Troubleshoot production latency bottlenecks'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Senior engineer driving technical roadmaps, cross-team architecture, distributed resilience, and engineering mentorship.', expectations: ['Architect fault-tolerant systems handling millions of users', 'Lead technical post-mortems and preventative architecture initiatives', 'Set engineering culture and mentor developers across squads'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Data Structures & Algorithm Optimization (Trees, Graphs, DP)', 'Low-Level Design (SOLID Principles, Factory, Strategy)', 'High-Level System Design (Caching, Sharding, Load Balancing)', 'Behavioral STAR Scenarios & Collaborative Leadership'],
    sampleQuestions: [
      {
        question: 'Design an LRU (Least Recently Used) Cache supporting get() and put() in O(1) time complexity.',
        difficulty: 'Intermediate',
        topic: 'Data Structures',
        expectedPoints: ['Combine Hash Map with Doubly Linked List', 'Hash Map maps key to node in linked list for O(1) lookup', 'Doubly linked list maintains access order (head = most recent, tail = least recent)', 'Removing tail and moving node to head operates in O(1) pointer updates'],
        explanation: 'An LRU cache combines a Hash Map and a Doubly Linked List. The hash map provides O(1) key-to-node lookup. The doubly linked list allows removing any node in O(1) and splicing it to the head as the most recently accessed element. Evicting the least recently used element removes the node right before the tail in O(1).',
        followUp: 'How do you make this LRU Cache thread-safe under concurrent multi-threaded access?'
      }
    ],
    codingPracticeAreas: ['Arrays & Strings', 'Linked Lists & Trees', 'Graphs & Breadth-First Search', 'Heaps & Dynamic Programming'],
    practicalProjects: [{ title: 'Full Stack Issue Tracker & Kanban Platform', description: 'Collaborative issue tracker with real-time card updates, role-based access control, and activity audit trails.', suggestedTech: ['React', 'Node.js / Express', 'PostgreSQL', 'Socket.io', 'Docker'], keyFeatures: ['Real-time WebSocket sync', 'Optimistic UI updates', 'Audit history'] }],
    scenarioQuestions: ['How would you handle a sudden 10x traffic spike on a payment checkout service without taking down downstream databases?'],
    behavioralQuestions: ['Tell me about a time you made an engineering mistake that caused an issue. How did you resolve it and prevent it from recurring?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Algorithmic Rigor', duration: 'Weeks 1-2', topics: ['Arrays, Hash Maps, Two Pointers, and Sliding Window', 'Trees, Binary Search Trees, and Graph BFS/DFS', 'Dynamic Programming and Greedy Algorithms'], milestones: ['Solve 50 LeetCode Medium questions', 'Explain time and space complexity with precision'] },
      { phase: 'Phase 2: Low-Level & High-Level Design', duration: 'Weeks 3-4', topics: ['Object-Oriented Design patterns (Strategy, Factory, Observer)', 'System design fundamentals: Load Balancers, Caching, DB Sharding', 'REST API ergonomics and relational database normalization'], milestones: ['Design Parking Lot and Splitwise LLD', 'Design URL Shortener and Notification System HLD'] },
      { phase: 'Phase 3: Mock Interviews & Behavioral Mastery', duration: 'Weeks 5-6', topics: ['Behavioral STAR stories tailored to leadership competencies', 'End-to-end timed mock interview practice on CareerCompass AI'], milestones: ['Complete 5 full-length mock interviews', 'Prepare 6 structured STAR stories'] }
    ],
    relatedRoles: ['Software Development Engineer (SDE)', 'Full Stack Developer', 'Backend Developer', 'Frontend Developer'],
    transferableSkills: ['Problem Solving', 'System Design', 'Code Quality & Testing', 'Cross-Functional Collaboration'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Software Development Engineer (SDE)',
    jobFamily: 'Software Development',
    overview: 'Builds customer-facing services, high-throughput distributed systems, and scalable backend platforms, emphasizing algorithmic excellence, low-level design, and system resilience.',
    responsibilities: ['Write high-quality, maintainable code following team standards', 'Design scalable low-level object-oriented architectures', 'Collaborate with product and operations to deliver customer-centric features', 'Participate in on-call operational rotations and resolve production incidents'],
    requiredSkills: ['Data Structures & Algorithms', 'Core OOP Language (Java/C++/Python/Go)', 'Low-Level Design (LLD)', 'System Design Fundamentals', 'Relational Databases (SQL)', 'Git'],
    preferredSkills: ['Distributed Systems', 'Message Queues (Kafka/RabbitMQ)', 'Caching (Redis/Memcached)', 'Cloud Services (AWS/GCP)'],
    coreFundamentals: ['Algorithmic Time/Space Complexity', 'SOLID Principles & Design Patterns', 'Concurrency & Multithreading', 'ACID Transactions & Database Indexing', 'API Design & Idempotency'],
    toolsAndTechnologies: ['Java / C++ / Go', 'Docker', 'Git', 'PostgreSQL', 'Redis', 'AWS'],
    competencyLevels: {
      beginner: { description: 'SDE-1 focusing on writing bug-free modular code, completing assigned feature tasks, and understanding team operational practices.', expectations: ['Write clean, idiomatic code with thorough unit tests', 'Design modular classes using SOLID principles', 'Demonstrate strong algorithmic problem solving in DSA rounds'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'SDE-2 taking end-to-end ownership of major features, designing service architectures, and driving operational excellence.', expectations: ['Own service design, database schema, and deployment pipelines', 'Implement caching, rate limiting, and asynchronous processing', 'Mentor junior engineers and lead code review standards'], targetYOE: '2-5 YOE' },
      advanced: { description: 'SDE-3 / Senior SDE leading multi-service system designs, solving cross-org distributed bottlenecks, and setting engineering vision.', expectations: ['Architect high-scale distributed systems with five-nines availability', 'Define technical standards and influence product roadmaps', 'Solve deep scalability, latency, and reliability challenges'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Algorithmic Problem Solving (LeetCode Medium-Hard)', 'Machine Coding / Low-Level Design (LLD)', 'Distributed System Design (HLD)', 'Leadership Principles & Behavioral Scenarios'],
    sampleQuestions: [
      {
        question: 'Design an in-memory key-value store with support for transactions (BEGIN, COMMIT, ROLLBACK).',
        difficulty: 'Intermediate',
        topic: 'Low-Level Design',
        expectedPoints: ['Stack of state snapshots for nested transactions', 'Local transaction dictionary overriding global store', 'Commit flushes local changes to parent or global store', 'Rollback discards the active transaction frame'],
        explanation: 'The system maintains a global key-value map and a transaction stack of local maps. When BEGIN is called, a new empty map is pushed onto the stack. Reads check the top transaction map downwards until the key is found. Writes update the top transaction map. ROLLBACK pops the top map without applying changes. COMMIT applies the top map entries to the underlying parent frame or global store.',
        followUp: 'How do you handle key deletions within an active transaction?'
      }
    ],
    codingPracticeAreas: ['Binary Trees & Graphs', 'Dynamic Programming', 'Heaps & Priority Queues', 'Monotonic Stacks', 'Two Pointers'],
    practicalProjects: [{ title: 'Scalable Ride Matching Platform', description: 'Microservices architecture matching riders with nearby drivers using geo-spatial indexing and WebSocket updates.', suggestedTech: ['Java / Spring Boot', 'Redis Geo', 'PostgreSQL', 'WebSockets'], keyFeatures: ['Proximity search', 'Driver state machine', 'WebSocket broadcast'] }],
    scenarioQuestions: ['How would you guarantee zero duplicate order placements if a mobile client loses connection right after tapping "Place Order"?'],
    behavioralQuestions: ['Describe a scenario where you had to push back on a product feature deadline due to architectural or security risks.'],
    preparationRoadmap: [
      { phase: 'Phase 1: DSA Mastery', duration: 'Weeks 1-2', topics: ['Advanced Trees, Graphs, and Topological Sort', 'Dynamic Programming and Interval Scheduling', 'Binary Search on Answer'], milestones: ['Solve 50 LeetCode Medium/Hard problems', 'Master live coding without syntax autocompletion'] },
      { phase: 'Phase 2: Machine Coding & LLD', duration: 'Weeks 3-4', topics: ['SOLID principles and Design Patterns (Strategy, Factory, Observer)', 'Machine Coding round practice under 90-minute time limits', 'Writing clean, testable, modular driver code'], milestones: ['Code Parking Lot, Elevator, and Snake & Ladder systems', 'Ensure working unit tests and extensible interfaces'] },
      { phase: 'Phase 3: High-Level System Design & Behavioral', duration: 'Weeks 5-6', topics: ['System design for high scale (Rate Limiters, Feeds, Chat)', 'Amazon Leadership Principles / STAR behavioral framework', 'CareerCompass AI Mock Interview sessions'], milestones: ['Complete 5 mock interviews', 'Design Twitter/X Feed and WhatsApp Messaging Architecture'] }
    ],
    relatedRoles: ['Software Engineer', 'Backend Developer', 'Full Stack Developer', 'Solutions Architect'],
    transferableSkills: ['High-Performance Coding', 'Low-Level Architecture', 'Distributed Systems', 'Operational Excellence'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Backend Developer',
    jobFamily: 'Software Development',
    overview: 'Specializes in server-side logic, database management, API design, business rule processing, and high-performance distributed backend architectures.',
    responsibilities: ['Architect high-scale RESTful, GraphQL, and gRPC APIs', 'Design relational and document database schemas with optimized indexing', 'Implement background job queues, caching strategies, and event streaming', 'Ensure backend security (OAuth2, JWT, rate limiting, data encryption)'],
    requiredSkills: ['Backend Language (Node.js/Java/Python/Go)', 'RESTful APIs', 'SQL & Relational Databases', 'Database Indexing & Transactions', 'Caching (Redis)', 'Git'],
    preferredSkills: ['Message Brokers (Kafka/RabbitMQ)', 'GraphQL', 'Docker & Kubernetes', 'Microservices Architecture', 'Cloud Services (AWS/GCP)'],
    coreFundamentals: ['Client-Server Protocol (HTTP/HTTPS/HTTP2)', 'Database Concurrency & ACID', 'Stateless Architecture & Session Management', 'API Rate Limiting & Authentication', 'Message Queue Semantics (At-least-once, Idempotency)'],
    toolsAndTechnologies: ['Postman', 'Docker', 'PostgreSQL / MySQL', 'Redis', 'Kafka', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to build CRUD endpoints, perform basic SQL queries, handle errors gracefully, and write integration tests.', expectations: ['Design RESTful endpoints following standard HTTP methods', 'Implement database models and relational queries', 'Authenticate requests with JWT tokens'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Capable of designing microservices, asynchronous task queues, caching layers, and database sharding.', expectations: ['Design resilient database transactions and solve slow queries with EXPLAIN ANALYZE', 'Implement distributed background jobs with Celery, BullMQ, or Kafka', 'Apply caching patterns (Cache-Aside, Write-Through) with Redis'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting large-scale distributed systems, multi-region database replication, event-driven sagas, and sub-millisecond latencies.', expectations: ['Design distributed consensus and zero-downtime database schema migrations', 'Implement global rate limiters and circuit breaker resilience', 'Lead backend architectural vision and mentor engineering teams'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Database Indexing (B-Trees vs Hash Indexes) & Query Optimization', 'REST vs GraphQL vs gRPC Trade-offs', 'Caching Strategies & Cache Invalidation (Cache Stampede, TTL)', 'Distributed Transactions & Saga Pattern', 'API Rate Limiting Algorithms (Token Bucket, Leaky Bucket)'],
    sampleQuestions: [
      {
        question: 'Explain how a B-Tree database index speeds up SELECT queries and why having too many indexes degrades write performance.',
        difficulty: 'Intermediate',
        topic: 'Database Internals',
        expectedPoints: ['B-Tree maintains balanced sorted structure for O(log n) lookups and range scans', 'Leaf nodes store pointers to table heap rows or clustered data', 'Every INSERT, UPDATE, or DELETE must update the table and rebalance all associated B-Tree indexes', 'Excessive indexes increase I/O, lock contention, and disk storage'],
        explanation: 'A B-Tree index maintains a self-balancing tree structure where keys are kept sorted. Lookups and range queries traverse root to leaf in O(log n) page reads. However, every INSERT, UPDATE, or DELETE must modify the base table and rebalance every indexed B-Tree, significantly increasing disk I/O and lock duration.',
        followUp: 'What is a covering index and how does it prevent table heap lookups?'
      }
    ],
    codingPracticeAreas: ['Hash Maps', 'Interval Overlaps', 'Priority Queues', 'Graph Shortest Paths', 'Binary Search'],
    practicalProjects: [{ title: 'High-Throughput Notification Service', description: 'Microservice supporting SMS, Email, and Push notifications with priority queues, rate limits, and dead-letter retries.', suggestedTech: ['Node.js / Java', 'Redis', 'Kafka / BullMQ', 'PostgreSQL'], keyFeatures: ['Multi-channel delivery', 'User rate limits', 'Delivery status webhooks'] }],
    scenarioQuestions: ['How would you handle cache stampede (thundering herd) when a popular product cache key expires simultaneously for 50,000 concurrent users?'],
    behavioralQuestions: ['Describe a time you discovered a severe security vulnerability or performance regression in a backend API. How did you remediate it?'],
    preparationRoadmap: [
      { phase: 'Phase 1: API & Database Foundations', duration: 'Weeks 1-2', topics: ['REST API design standards and HTTP status codes', 'Relational database schema normalization and ACID', 'SQL indexing and query analysis with EXPLAIN'], milestones: ['Build a production-ready API with PostgreSQL', 'Solve 30 data structure problems'] },
      { phase: 'Phase 2: Asynchronous Systems & Caching', duration: 'Weeks 3-4', topics: ['Redis caching patterns and cache stampede prevention', 'Message queues (Kafka, RabbitMQ, BullMQ)', 'Authentication, JWT, OAuth2, and security best practices'], milestones: ['Implement an asynchronous background worker pipeline', 'Dockerize complete multi-container stack'] },
      { phase: 'Phase 3: Distributed Backend Architecture', duration: 'Weeks 5-6', topics: ['Database partitioning, sharding, and replication lag', 'Distributed locking and idempotency patterns', 'Mock interview sessions on CareerCompass AI'], milestones: ['Complete 5 backend mock interview sessions', 'Design an end-to-end distributed backend system'] }
    ],
    relatedRoles: ['Software Engineer', 'Full Stack Developer', 'Cloud Engineer', 'Database Administrator'],
    transferableSkills: ['Database Optimization', 'API Ergonomics', 'Asynchronous Systems', 'Backend Security'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Frontend Developer',
    jobFamily: 'Software Development',
    overview: 'Specializes in building responsive, accessible, high-performance user interfaces and single-page web applications using modern JavaScript/TypeScript, React, and CSS architectures.',
    responsibilities: ['Build interactive user interfaces using React, TypeScript, and modern CSS (Tailwind CSS)', 'Optimize client-side performance, Core Web Vitals, bundle sizes, and re-renders', 'Ensure web accessibility (WCAG AA), cross-browser compatibility, and mobile responsiveness', 'Integrate RESTful and GraphQL APIs with robust error handling and loading states'],
    requiredSkills: ['JavaScript (ES6+)', 'TypeScript', 'React', 'HTML5 & CSS3', 'State Management', 'Web Performance', 'Git'],
    preferredSkills: ['Next.js / SSR', 'Tailwind CSS', 'GraphQL', 'Testing (Jest, React Testing Library)', 'Web Vitals Optimization'],
    coreFundamentals: ['DOM & Virtual DOM Reconciliation', 'JavaScript Event Loop (Microtasks vs Macrotasks)', 'CSS Box Model, Flexbox & Grid', 'Closures & Scope Chain', 'Component Lifecycle & React Hooks', 'Browser Rendering Pipeline (Parse, Layout, Paint, Composite)'],
    toolsAndTechnologies: ['VS Code', 'Chrome DevTools', 'Vite / Webpack', 'npm / pnpm', 'Git', 'Figma'],
    competencyLevels: {
      beginner: { description: 'Proficient in modern JavaScript, HTML/CSS layout, React components, hooks (useState, useEffect), and consuming REST APIs.', expectations: ['Build responsive pages using Flexbox and Grid', 'Manage local state and props without prop drilling', 'Handle asynchronous API calls with loading/error states'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Advanced React patterns, custom hooks, state management (Redux Toolkit/Zustand), component memoization, and testing with RTL.', expectations: ['Profile and eliminate unnecessary re-renders with React DevTools', 'Implement optimistic updates and infinite scrolling lists', 'Write robust unit and integration tests with React Testing Library'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of Core Web Vitals, SSR/SSG architectures (Next.js), Microfrontends, custom design systems, and browser rendering optimization.', expectations: ['Architect enterprise component libraries with accessibility compliance', 'Optimize bundle splitting, tree-shaking, and lazy loading', 'Mentor engineers on frontend engineering best practices'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['React Fiber Architecture & Reconciliation (Key Prop Mechanics)', 'JavaScript Event Loop (Call Stack, Microtasks, Macrotasks)', 'Web Performance Optimization (Debounce, Throttle, Code Splitting, Virtualization)', 'CSS Box Model (content-box vs border-box) & Layout', 'State Management Trade-offs (Zustand vs Redux vs Context API)'],
    sampleQuestions: [
      {
        question: 'Explain how the React Virtual DOM and reconciliation algorithm work, and why using array indices as key props can cause bugs.',
        difficulty: 'Beginner',
        topic: 'React Core',
        expectedPoints: ['Virtual DOM is an in-memory representation of real DOM', 'Reconciliation diffs new VDOM against previous VDOM to compute minimal mutations', 'Keys provide stable identities across renders', 'Index keys cause state mismatches when items are reordered, inserted, or deleted'],
        explanation: 'React maintains a Virtual DOM snapshot in memory. On state updates, it renders a new tree and diffs it against the previous one using its reconciliation algorithm. Keys give elements stable identities; using array indices confuses the diffing engine if items are inserted or reordered, leading to retained component state on incorrect elements.',
        followUp: 'How does React 18 Concurrent Mode enable interruptible rendering?'
      }
    ],
    codingPracticeAreas: ['String Manipulation', 'Object Transformations', 'Debounce & Throttle Implementation', 'Flatten Array / Deep Clone in JavaScript', 'DOM Tree Traversal'],
    practicalProjects: [{ title: 'Interactive Analytics Dashboard with Virtualized Tables', description: 'High-performance React dashboard rendering 50,000 real-time data rows with list virtualization and chart visualizations.', suggestedTech: ['React', 'TypeScript', 'Tailwind CSS', 'Recharts', 'TanStack Virtual'], keyFeatures: ['Virtual scrolling', 'Real-time sorting', 'Dark/light theme toggle'] }],
    scenarioQuestions: ['How would you diagnose and fix a laggy text input inside a complex React form that re-renders 50 sub-components on every keystroke?'],
    behavioralQuestions: ['Tell me about a time you collaborated with a UI/UX designer to resolve an ambiguous or technically impractical design specification.'],
    preparationRoadmap: [
      { phase: 'Phase 1: JavaScript & Web Foundations', duration: 'Weeks 1-2', topics: ['JavaScript ES6+, closures, event loop, and promises', 'CSS Box Model, Flexbox, Grid, and responsive media queries', 'DOM manipulation and event delegation'], milestones: ['Implement custom Promise.all and debounce/throttle', 'Build responsive landing page from Figma design'] },
      { phase: 'Phase 2: React Deep Dive & State', duration: 'Weeks 3-4', topics: ['React hooks, custom hooks, and Fiber reconciliation', 'Client state management with Zustand / Redux Toolkit', 'Testing components with React Testing Library and Vitest'], milestones: ['Build a production-grade single page app with TypeScript', 'Achieve 85%+ frontend test coverage'] },
      { phase: 'Phase 3: Performance, Next.js & Mock Interviews', duration: 'Weeks 5-6', topics: ['Core Web Vitals (LCP, FID/INP, CLS) and profiling', 'Server-Side Rendering (SSR) and streaming with Next.js', 'Frontend mock interviews on CareerCompass AI'], milestones: ['Complete 5 frontend mock interviews', 'Achieve a 95+ Lighthouse performance score on project'] }
    ],
    relatedRoles: ['Full Stack Developer', 'Web Developer', 'UI/UX Designer', 'Mobile App Developer'],
    transferableSkills: ['UI/UX Implementation', 'Client-Side Performance', 'Cross-Platform Responsive Design', 'API Integration'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Full Stack Developer',
    jobFamily: 'Software Development',
    overview: 'Versatile engineer capable of delivering end-to-end web applications, encompassing responsive frontends, scalable backend services, database design, and cloud deployments.',
    responsibilities: ['Build full-featured web applications spanning frontend UI, backend APIs, and database schemas', 'Ensure seamless data integration and state synchronization between client and server', 'Implement secure authentication, authorization, and role-based permissions', 'Deploy and maintain containerized applications on cloud platforms'],
    requiredSkills: ['Frontend (React/TypeScript/HTML/CSS)', 'Backend (Node.js/Java/Python)', 'Databases (SQL & NoSQL)', 'RESTful APIs', 'Git', 'Authentication (JWT/OAuth)'],
    preferredSkills: ['Next.js', 'Docker', 'GraphQL', 'Tailwind CSS', 'CI/CD Pipelines', 'AWS / Cloud Hosting'],
    coreFundamentals: ['End-to-End Client-Server Architecture', 'RESTful API Standards & HTTP Semantics', 'Relational Database Schema Design & Normalization', 'Frontend State Management & DOM Rendering', 'Security Principles (CORS, CSRF, XSS, SQL Injection)'],
    toolsAndTechnologies: ['VS Code', 'Docker', 'PostgreSQL / MongoDB', 'Git', 'Vercel / AWS', 'Postman'],
    competencyLevels: {
      beginner: { description: 'Able to build and connect a React frontend to an Express/Spring backend with MongoDB/PostgreSQL and basic CRUD operations.', expectations: ['Build responsive frontend forms with validation', 'Develop REST APIs with proper HTTP status codes', 'Connect and query databases with ORM or SQL'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Full architectural ownership of client-server features, state management, caching, database indexing, and containerized deployment.', expectations: ['Design normalized schemas and write optimized SQL queries', 'Implement JWT authentication and role-based route guards', 'Containerize applications with Docker Compose'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting complete multi-tier cloud applications, microservices, serverless components, CI/CD automation, and scaling strategies.', expectations: ['Architect high-availability web applications for high concurrent traffic', 'Lead full stack technical choices and mentor cross-functional squads', 'Establish automated test pipelines and security auditing'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Full Stack Architecture & Data Flow (Client -> Gateway -> Backend -> DB)', 'Authentication Flows (JWT vs Session Cookies, Refresh Tokens, CORS)', 'Database Schema Design (Relational vs Document Model Trade-offs)', 'Web Security Mitigations (XSS, CSRF, SQL Injection)', 'End-to-End Performance Optimization (Frontend Bundle vs Backend DB Queries)'],
    sampleQuestions: [
      {
        question: 'Explain how JWT authentication works in a full-stack application and compare storing tokens in HttpOnly cookies versus browser LocalStorage.',
        difficulty: 'Beginner',
        topic: 'Web Security',
        expectedPoints: ['JWT contains Header, Payload, and Signature', 'Client sends token in Authorization header or cookie', 'LocalStorage is vulnerable to XSS attacks if malicious scripts execute', 'HttpOnly cookies prevent JavaScript access, mitigating XSS but requiring CSRF protection'],
        explanation: 'A JSON Web Token consists of a Header, Payload, and Signature. Storing tokens in LocalStorage allows simple access but exposes the token to XSS attacks. Storing tokens in HttpOnly SameSite cookies prevents client-side JavaScript access, mitigating XSS theft, although developers must implement anti-CSRF tokens for mutating requests.',
        followUp: 'How do you implement short-lived access tokens with secure refresh token rotation?'
      }
    ],
    codingPracticeAreas: ['Arrays & Hash Maps', 'Two Pointers & Sliding Window', 'Linked Lists & Trees', 'Interval Scheduling'],
    practicalProjects: [{ title: 'Full Stack Job Application Intelligence Tracker', description: 'End-to-end full stack platform with Kanban tracking, resume parsing, interactive charts, and JWT authentication.', suggestedTech: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'], keyFeatures: ['Kanban drag-and-drop', 'Resume PDF extraction', 'JWT authentication'] }],
    scenarioQuestions: ['How would you troubleshoot a full stack bug where users report intermittent 504 Gateway Timeout errors during form submissions?'],
    behavioralQuestions: ['Describe how you prioritize trade-offs between rapid feature delivery and writing comprehensive test suites.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Frontend & Backend Foundations', duration: 'Weeks 1-2', topics: ['Modern React, TypeScript, and responsive CSS', 'Node.js/Express or Spring Boot REST API architecture', 'PostgreSQL database modeling and SQL queries'], milestones: ['Build a full stack CRUD application with authentication', 'Solve 30 LeetCode coding problems'] },
      { phase: 'Phase 2: Security, State & Databases', duration: 'Weeks 3-4', topics: ['Web security: CORS, XSS, CSRF, and SQL Injection', 'State management and client caching with TanStack Query', 'Docker containerization and environment variables'], milestones: ['Implement JWT authentication with refresh token rotation', 'Deploy full stack app to Docker Compose'] },
      { phase: 'Phase 3: System Design & Mock Interviews', duration: 'Weeks 5-6', topics: ['Full stack system design (E-Commerce, Social Feed, Dashboard)', 'Mock interview sessions on CareerCompass AI'], milestones: ['Complete 5 full stack mock interviews', 'Design and present an end-to-end web architecture'] }
    ],
    relatedRoles: ['Software Engineer', 'Frontend Developer', 'Backend Developer', 'Web Developer'],
    transferableSkills: ['End-to-End Problem Solving', 'Full Lifecycle Development', 'API Design', 'Database Modeling'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Mobile App Developer',
    jobFamily: 'Software Development',
    overview: 'Develops engaging, high-performance mobile applications for Android and iOS using cross-platform frameworks (React Native, Flutter) or native toolkits.',
    responsibilities: ['Build smooth, responsive mobile experiences for iOS and Android', 'Manage client state, offline storage, and background sync', 'Integrate native device APIs (Camera, GPS, Bluetooth, Push Notifications)', 'Publish and maintain mobile apps on Google Play Store and Apple App Store'],
    requiredSkills: ['React Native or Flutter', 'JavaScript / TypeScript or Dart', 'Mobile UI/UX Principles', 'REST APIs', 'Offline Storage (SQLite/AsyncStorage)', 'Git'],
    preferredSkills: ['Native Android (Kotlin) / iOS (Swift)', 'App Store Deployment Pipelines', 'Push Notifications (FCM)', 'State Management (Redux/MobX/Bloc)'],
    coreFundamentals: ['Mobile App Lifecycle (Foreground, Background, Suspended)', 'Touch Gestures & 60fps Animation Mechanics', 'Memory Management & Image Caching', 'Offline-First Architecture & Network Sync', 'App Store Review Guidelines'],
    toolsAndTechnologies: ['Android Studio', 'Xcode', 'React Native CLI / Flutter', 'Postman', 'Git', 'Firebase'],
    competencyLevels: {
      beginner: { description: 'Able to build mobile screens, manage form inputs, navigate between screens, and consume REST APIs.', expectations: ['Build responsive mobile layouts across screen sizes', 'Implement stack and tab navigation', 'Fetch and display API data with loading states'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in offline-first caching, background services, push notifications, and performance optimization.', expectations: ['Optimize flat list rendering for large datasets', 'Implement offline sync with SQLite or WatermelonDB', 'Integrate native device permissions and push alerts'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of native bridge architecture, custom native modules in Swift/Kotlin, JSI/Fabric in React Native, and CI/CD app pipelines.', expectations: ['Build native bridge modules bridging complex C++ or Swift libraries', 'Eliminate frame drops and optimize startup time (TTI)', 'Automate Fastlane deployment pipelines'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Mobile App Lifecycle & Memory Pressure Handling', 'Virtual List Optimization in Mobile (FlatList / ListView)', 'Offline Storage & Data Synchronization Patterns', 'Push Notification Architecture (APNs & FCM)', 'Cross-Platform Bridge Architecture vs Native Execution'],
    sampleQuestions: [
      {
        question: 'How do you optimize a mobile list containing thousands of images to maintain a consistent 60fps frame rate without memory crashes?',
        difficulty: 'Intermediate',
        topic: 'Mobile Performance',
        expectedPoints: ['Use virtualized list components (FlatList) that render only visible rows', 'Resize and downsample images before rendering in memory', 'Implement aggressive image caching (FastImage) with disk and memory bounds', 'Avoid anonymous inline arrow functions in renderItem to prevent re-creation'],
        explanation: 'Rendering large lists requires windowing (virtualization) so only visible items remain in the view hierarchy. Images must be downsampled to exact container dimensions to prevent allocating full-resolution bitmaps in RAM. Utilizing dedicated image caching libraries with LRU disk/memory caches prevents repeated network fetches and keeps the UI thread at 60fps.',
        followUp: 'How does the new React Native architecture (Fabric and TurboModules) improve UI responsiveness?'
      }
    ],
    codingPracticeAreas: ['Array Operations', 'Hash Maps', 'String Parsing', 'Two Pointers'],
    practicalProjects: [{ title: 'Offline-First Expense Tracking Mobile App', description: 'Cross-platform mobile app with local SQLite storage, receipt image capture, and automatic cloud sync when network restores.', suggestedTech: ['React Native / Flutter', 'SQLite', 'TypeScript', 'Firebase'], keyFeatures: ['Offline sync', 'Camera receipt capture', 'Biometric login'] }],
    scenarioQuestions: ['How would you handle an unexpected network drop in the middle of a critical payment submission on a mobile device?'],
    behavioralQuestions: ['Tell me about a time you had to reject or compromise on a design specification because it introduced unacceptable mobile frame drops.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Mobile UI & Navigation', duration: 'Weeks 1-2', topics: ['Mobile layouts, Flexbox, and touch gestures', 'Navigation patterns (Stack, Tabs, Modals)', 'State management and component lifecycle'], milestones: ['Build a multi-screen mobile app', 'Solve 20 data structure problems'] },
      { phase: 'Phase 2: Offline Storage & Device APIs', duration: 'Weeks 3-4', topics: ['Offline storage with SQLite / AsyncStorage', 'Camera, Geolocation, and Push Notifications', 'Performance profiling and list virtualization'], milestones: ['Implement offline-first sync mechanism', 'Profile FPS using React Native / Flutter performance overlay'] },
      { phase: 'Phase 3: Store Deployment & Mock Interviews', duration: 'Weeks 5-6', topics: ['App Store and Play Store release requirements', 'Mobile architecture system design', 'Mobile mock interviews on CareerCompass AI'], milestones: ['Complete 5 mobile mock interview sessions', 'Configure automated Fastlane build pipeline'] }
    ],
    relatedRoles: ['Android Developer', 'iOS Developer', 'Frontend Developer', 'Software Engineer'],
    transferableSkills: ['Client-Side Architecture', 'Mobile UI/UX Design', 'Offline Data Synchronization', 'API Integration'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Android Developer',
    jobFamily: 'Software Development',
    overview: 'Specializes in native Android engineering using Kotlin, Jetpack Compose, Coroutines, and modern Android architecture guidelines (MVVM/MVI).',
    responsibilities: ['Architect native Android applications using Kotlin and Jetpack Compose', 'Implement asynchronous reactive pipelines with Kotlin Coroutines and StateFlow', 'Follow Android Clean Architecture and MVVM patterns', 'Optimize app memory footprint, battery consumption, and cold start performance'],
    requiredSkills: ['Kotlin', 'Android SDK', 'Jetpack Compose', 'Coroutines & Flow', 'Room Database', 'Git', 'OOP'],
    preferredSkills: ['Dagger-Hilt Dependency Injection', 'Retrofit & OkHttp', 'Clean Architecture', 'CI/CD with Fastlane', 'Unit Testing (JUnit, Mockk)'],
    coreFundamentals: ['Android Activity & Fragment Lifecycles', 'Process Priority & Garbage Collection', 'Kotlin Language Features (Extensions, Data Classes, Sealed Classes)', 'Dependency Injection with Hilt', 'Room Database & SQLite Architecture'],
    toolsAndTechnologies: ['Android Studio', 'Gradle', 'Git', 'Postman', 'Firebase', 'LeakCanary'],
    competencyLevels: {
      beginner: { description: 'Understands basic Android components (Activities, Fragments, Intents), Kotlin syntax, and XML / Compose layouts.', expectations: ['Build user interfaces with Jetpack Compose', 'Consume REST APIs using Retrofit', 'Handle runtime permissions and lifecycle events'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in MVVM architecture, Coroutines/StateFlow, Room persistence, Hilt dependency injection, and LeakCanary memory profiling.', expectations: ['Implement clean architecture separating Data, Domain, and UI layers', 'Manage background work with WorkManager', 'Detect and resolve memory leaks using LeakCanary'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of custom Compose layouts, modular Gradle architectures, performance benchmarking, and complex NDK / C++ integrations.', expectations: ['Optimize app cold start time (Macrobenchmark)', 'Architect multi-module Android codebases', 'Mentor Android squads and establish automated testing'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Activity / Fragment Lifecycle & Process Death Handling', 'Kotlin Coroutines vs Threads & Exception Handling in CoroutineScope', 'Jetpack Compose Recomposition & State Hoisting', 'Room Database Architecture & Migrations', 'Memory Leaks (Context Leak, Static References, Listeners)'],
    sampleQuestions: [
      {
        question: 'Explain what causes a memory leak in Android when passing Activity Context to a long-lived singleton or background thread.',
        difficulty: 'Beginner',
        topic: 'Android Fundamentals',
        expectedPoints: ['Activity retains references to the entire view hierarchy and layout objects', 'Singleton holding Activity Context prevents garbage collection after Activity finishes', 'Causes persistent memory leak and eventual OutOfMemoryError', 'Use ApplicationContext or WeakReference to prevent leak'],
        explanation: 'An Activity Context holds references to the entire window, view hierarchy, and resources. If passed to a singleton or background listener, that singleton retains the Activity instance even after onDestroy() completes. Because the reference remains active, the GC cannot reclaim the memory, leaking the entire Activity.',
        followUp: 'How does LeakCanary detect memory leaks automatically in debug builds?'
      }
    ],
    codingPracticeAreas: ['Hash Maps', 'Strings', 'Trees & Breadth-First Search', 'Two Pointers'],
    practicalProjects: [{ title: 'Podcast Player with Background MediaPlayback', description: 'Native Android media streaming app utilizing Media3 ExoPlayer, Jetpack Compose, and offline Room caching.', suggestedTech: ['Kotlin', 'Jetpack Compose', 'Media3 ExoPlayer', 'Room', 'Hilt'], keyFeatures: ['Background playback', 'Lock screen controls', 'Offline download'] }],
    scenarioQuestions: ['How would you handle user data input in an Android form so that data is preserved when the user rotates the device or the OS kills the process?'],
    behavioralQuestions: ['Tell me about a time you optimized an Android app to reduce battery consumption or network payload size.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Kotlin & Android Lifecycles', duration: 'Weeks 1-2', topics: ['Kotlin language depth (Sealed classes, extensions, scope functions)', 'Activity and Fragment lifecycles and configuration changes', 'Jetpack Compose declarative UI basics'], milestones: ['Build a responsive Jetpack Compose application', 'Solve 25 data structure problems in Kotlin'] },
      { phase: 'Phase 2: Architecture & Concurrency', duration: 'Weeks 3-4', topics: ['Kotlin Coroutines, Dispatchers, and StateFlow', 'Room Database persistence and migrations', 'Dependency injection with Dagger-Hilt'], milestones: ['Implement Clean Architecture with MVVM', 'Write unit tests for ViewModels using Mockk'] },
      { phase: 'Phase 3: Performance & Android System Design', duration: 'Weeks 5-6', topics: ['Memory leak detection with LeakCanary', 'Android System Design (Image Downloader, News Reader)', 'Android mock interviews on CareerCompass AI'], milestones: ['Complete 5 Android mock interviews', 'Benchmark app startup time using Android Studio Profiler'] }
    ],
    relatedRoles: ['Mobile App Developer', 'Software Engineer', 'iOS Developer', 'Frontend Developer'],
    transferableSkills: ['Declarative UI Programming', 'Reactive State Management', 'Client Database Architecture', 'Performance Profiling'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'iOS Developer',
    jobFamily: 'Software Development',
    overview: 'Specializes in native iOS and iPadOS engineering using Swift, SwiftUI, UIKit, Combine/Async-Await, and Apple Human Interface Guidelines.',
    responsibilities: ['Build elegant native iOS applications using Swift and SwiftUI', 'Implement asynchronous workflows using Modern Swift Concurrency (Async/Await, Actors)', 'Ensure strict memory safety and avoid retain cycles with Automatic Reference Counting (ARC)', 'Deploy and manage releases through App Store Connect and TestFlight'],
    requiredSkills: ['Swift', 'iOS SDK', 'SwiftUI', 'UIKit', 'Swift Concurrency (Async/Await)', 'Git', 'OOP'],
    preferredSkills: ['Combine Framework', 'CoreData / SwiftData', 'Clean Architecture (MVVM/TCA)', 'CocoaPods / SPM', 'Unit Testing (XCTest)'],
    coreFundamentals: ['Automatic Reference Counting (ARC) & Strong/Weak/Unowned References', 'View Controller Lifecycle & SwiftUI View Updates', 'Value Types (Structs) vs Reference Types (Classes)', 'Protocols & Protocol-Oriented Programming (POP)', 'Grand Central Dispatch (GCD) & Swift Actors'],
    toolsAndTechnologies: ['Xcode', 'Instruments Profiler', 'Swift Package Manager', 'Git', 'CocoaPods', 'TestFlight'],
    competencyLevels: {
      beginner: { description: 'Strong command of Swift syntax, structs vs classes, building views with SwiftUI, and networking with URLSession.', expectations: ['Build user interfaces with SwiftUI and UIKit', 'Perform network requests with URLSession and async/await', 'Manage navigation and simple user preferences'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in MVVM architecture, CoreData/SwiftData persistence, ARC retain cycle prevention, and custom UI components.', expectations: ['Identify and resolve retain cycles using Xcode Memory Graph Debugger', 'Implement CoreData / SwiftData offline persistence', 'Write unit and UI tests using XCTest'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of Swift Actors, structured concurrency, custom SwiftUI view layouts, modular SPM architecture, and Instruments performance profiling.', expectations: ['Prevent data races in multi-threaded code using Swift Actors', 'Profile CPU and memory allocation with Xcode Instruments', 'Architect enterprise iOS codebases using The Composable Architecture (TCA)'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Automatic Reference Counting (ARC), Retain Cycles & weak/unowned', 'Value Types (Structs/Enums) vs Reference Types (Classes) in Swift', 'Swift Concurrency (Actors, Task, Async/Await) vs GCD', 'SwiftUI State Management (@State, @Binding, @Observable, @Environment)', 'CoreData vs SwiftData Persistence'],
    sampleQuestions: [
      {
        question: 'Explain what causes a retain cycle in Swift and how you prevent it using weak and unowned references in closures.',
        difficulty: 'Beginner',
        topic: 'Swift Memory Management',
        expectedPoints: ['Retain cycle occurs when two class instances hold strong references to each other', 'ARC reference count never reaches zero, preventing memory deallocation', 'Closures capturing self strongly can cause retain cycles', 'Use a capture list [weak self] or [unowned self] to break strong reference cycle'],
        explanation: 'In Swift, classes are reference types managed by ARC. A retain cycle occurs when two objects retain strong references to each other, preventing their reference counts from ever reaching zero. To resolve this inside escaping closures, developers declare [weak self] in the capture list, converting self into an optional weak reference that does not increment the reference count.',
        followUp: 'When is it safe to use unowned instead of weak?'
      }
    ],
    codingPracticeAreas: ['Arrays & Hash Maps', 'Two Pointers', 'Binary Search', 'Linked Lists'],
    practicalProjects: [{ title: 'Crypto Portfolio Tracker with Widgets', description: 'Native iOS app with real-time price charts, SwiftData persistence, and interactive iOS 17 home screen widgets.', suggestedTech: ['Swift', 'SwiftUI', 'SwiftData', 'WidgetKit', 'Charts'], keyFeatures: ['Interactive widgets', 'Offline caching', 'Biometric Face ID'] }],
    scenarioQuestions: ['How would you troubleshoot a memory leak in an iOS app where memory consumption steadily climbs each time a user navigates between screens?'],
    behavioralQuestions: ['Tell me about an instance where you pushed for adherence to Apple Human Interface Guidelines against an unorthodox product request.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Swift & Memory Safety', duration: 'Weeks 1-2', topics: ['Swift syntax, optionals, structs vs classes, protocols', 'ARC, retain cycles, strong/weak/unowned references', 'SwiftUI declarative layouts and state properties'], milestones: ['Build a SwiftUI application from scratch', 'Solve 25 coding problems in Swift'] },
      { phase: 'Phase 2: Concurrency & Persistence', duration: 'Weeks 3-4', topics: ['Modern Swift Concurrency: async/await, Tasks, and Actors', 'SwiftData / CoreData offline persistence and queries', 'Networking with URLSession and Codable parsing'], milestones: ['Implement MVVM architecture with async/await', 'Diagnose retain cycles using Xcode Memory Graph'] },
      { phase: 'Phase 3: Instruments & iOS System Design', duration: 'Weeks 5-6', topics: ['Xcode Instruments profiling (Leaks, Time Profiler)', 'iOS System Design (Image Caching Library, Feed App)', 'iOS mock interviews on CareerCompass AI'], milestones: ['Complete 5 iOS mock interviews', 'Design an offline-first social feed with image caching'] }
    ],
    relatedRoles: ['Mobile App Developer', 'Software Engineer', 'Android Developer', 'Frontend Developer'],
    transferableSkills: ['Native UI/UX Engineering', 'Memory Management (ARC)', 'Client Architecture', 'Declarative Programming'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Web Developer',
    jobFamily: 'Software Development',
    overview: 'Builds, maintains, and optimizes dynamic websites, web applications, and CMS solutions, ensuring cross-browser compatibility, web performance, and SEO compliance.',
    responsibilities: ['Build interactive web pages using HTML5, CSS3, JavaScript, and modern frameworks', 'Ensure cross-browser compatibility, responsiveness, and web accessibility', 'Optimize page load speeds, SEO metadata, and Core Web Vitals', 'Integrate third-party APIs, payment gateways, and content management systems'],
    requiredSkills: ['HTML5', 'CSS3 / SASS', 'JavaScript', 'Responsive Web Design', 'REST APIs', 'Git'],
    preferredSkills: ['React / Vue.js', 'Tailwind CSS', 'WordPress / Headless CMS', 'SEO Optimization', 'Web Performance'],
    coreFundamentals: ['HTML Semantics & Accessibility (ARIA)', 'CSS Box Model, Flexbox & Grid', 'JavaScript DOM Manipulation & Event Handling', 'Web Performance & Image Optimization', 'HTTP Status Codes & Browser Caching'],
    toolsAndTechnologies: ['VS Code', 'Chrome DevTools', 'Git', 'Figma', 'Lighthouse', 'npm'],
    competencyLevels: {
      beginner: { description: 'Able to convert designs into semantic HTML/CSS, build responsive layouts, and use JavaScript for interactive behaviors.', expectations: ['Write semantic, accessible HTML5 elements', 'Build responsive mobile-first layouts with Flexbox/Grid', 'Fetch data from REST APIs and manipulate the DOM'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in modern frontend frameworks (React/Vue), build tooling (Vite), performance tuning, and CMS integrations.', expectations: ['Build component-based interfaces with React or Vue', 'Optimize Lighthouse scores for performance, accessibility, and SEO', 'Implement client-side form validation and state management'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of web performance architecture, headless CMS ecosystems, technical SEO, web security, and micro-sites.', expectations: ['Architect high-traffic web platforms with edge caching (Cloudflare)', 'Optimize Core Web Vitals across diverse international devices', 'Lead web development standards and mentor junior developers'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['CSS Specificity, Inheritance & the Cascade', 'Event Bubbling vs Event Capturing in DOM', 'Optimizing Core Web Vitals (LCP, FID/INP, CLS)', 'Semantic HTML & Web Accessibility (WCAG 2.1)', 'Browser Caching (Cache-Control, ETag, Service Workers)'],
    sampleQuestions: [
      {
        question: 'Explain the difference between event bubbling and event capturing, and how event delegation leverages these mechanisms.',
        difficulty: 'Beginner',
        topic: 'JavaScript DOM',
        expectedPoints: ['Capturing phase travels from window down to target element', 'Bubbling phase travels from target element up back to window', 'Event delegation attaches a single listener to a parent element', 'Improves memory usage and dynamically handles newly added children'],
        explanation: 'DOM events first traverse downwards from window to the target element (capturing phase) and then bubble back upwards (bubbling phase). Event delegation uses event bubbling by placing a single listener on a parent container to manage events from all current and future child elements, saving memory and eliminating redundant listeners.',
        followUp: 'How do event.stopPropagation() and event.preventDefault() differ?'
      }
    ],
    codingPracticeAreas: ['DOM Manipulation', 'String Formatting', 'Array Operations', 'Object Mapping'],
    practicalProjects: [{ title: 'Accessible Corporate Web Portal with Headless CMS', description: 'High-performance responsive corporate website with dynamic blog, search, dark mode, and 98+ Lighthouse scores.', suggestedTech: ['HTML5', 'Tailwind CSS', 'JavaScript / React', 'Strapi CMS'], keyFeatures: ['100% WCAG AA accessible', 'Lighthouse 98+ performance', 'SEO structured data'] }],
    scenarioQuestions: ['How would you improve a website whose Largest Contentful Paint (LCP) score is currently 5.8 seconds on mobile 3G networks?'],
    behavioralQuestions: ['Tell me about a time you had to balance marketing requests for tracking scripts with maintaining fast page load speeds.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Semantic HTML & Modern CSS', duration: 'Weeks 1-2', topics: ['Semantic HTML5, ARIA labels, and accessibility', 'CSS Flexbox, Grid, animations, and Tailwind CSS', 'Responsive design for mobile, tablet, and desktop'], milestones: ['Build a 100% responsive portfolio website', 'Achieve zero accessibility errors in axe DevTools'] },
      { phase: 'Phase 2: JavaScript DOM & API Integration', duration: 'Weeks 3-4', topics: ['Modern JavaScript, asynchronous fetch, and event loop', 'DOM manipulation, event delegation, and form validation', 'Build tooling with Vite and npm packages'], milestones: ['Build an interactive web application consuming public APIs', 'Implement custom client-side form validation'] },
      { phase: 'Phase 3: Web Performance & SEO', duration: 'Weeks 5-6', topics: ['Core Web Vitals optimization and image compression', 'Technical SEO and OpenGraph metadata', 'Web developer mock interviews on CareerCompass AI'], milestones: ['Complete 5 web developer mock interview sessions', 'Audit and optimize website to achieve 95+ on Lighthouse'] }
    ],
    relatedRoles: ['Frontend Developer', 'Full Stack Developer', 'UI/UX Designer', 'Software Engineer'],
    transferableSkills: ['Responsive Design', 'Web Accessibility', 'Performance Optimization', 'SEO Fundamentals'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  }
];

module.exports = softwareDevelopmentRoles;
