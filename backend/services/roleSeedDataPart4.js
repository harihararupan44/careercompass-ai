/**
 * CareerCompass AI - Role Knowledge Base (Part 4)
 * Job Families:
 * - Testing and Specialized Engineering (8 Roles)
 * - Business and Product (6 Roles)
 */

const specializedAndBusinessRoles = [
  // ==========================================
  // TESTING AND SPECIALIZED ENGINEERING (8 Roles)
  // ==========================================
  {
    title: 'QA Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Ensures software quality, reliability, and user satisfaction through rigorous test planning, manual and exploratory testing, defect lifecycle management, and QA methodologies.',
    responsibilities: ['Design and execute comprehensive test plans, test cases, and test scenarios', 'Perform functional, regression, integration, and smoke testing across releases', 'Document and track software defects with detailed reproduction steps in Jira', 'Collaborate with developers and product managers to clarify acceptance criteria'],
    requiredSkills: ['Software Testing Life Cycle (STLC)', 'Test Case Design (Boundary Value, Equivalence Partitioning)', 'Defect Tracking (Jira/Bugzilla)', 'API Testing (Postman)', 'SQL Basics', 'Agile / Scrum Methodologies'],
    preferredSkills: ['Basic Test Automation (Selenium / Cypress)', 'Cross-Browser Testing', 'Mobile App Testing', 'Basic Git'],
    coreFundamentals: ['SDLC vs STLC Phases', 'Black Box Test Design Techniques', 'Defect Severity vs Priority', 'Verification vs Validation', 'Regression Testing Strategies'],
    toolsAndTechnologies: ['Jira', 'Postman', 'TestRail', 'Chrome DevTools', 'SQL', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to write clear test cases from user stories, execute manual test passes, log detailed bugs, and test REST APIs with Postman.', expectations: ['Write test cases with expected vs actual results', 'Identify edge cases using boundary value analysis', 'Execute API GET/POST requests and inspect payloads'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in test strategy formulation, database verification queries, basic API automation, and cross-browser test coverage.', expectations: ['Design comprehensive test suites for complex epics', 'Validate database state using relational SQL queries', 'Automate API test assertions in Postman collections'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise quality strategy, risk-based testing, establishing QA metrics, and driving defect prevention culture across squads.', expectations: ['Define organizational quality standards and release gates', 'Establish QA metrics (Defect Density, Defect Leakage)', 'Mentor QA engineers and lead exploratory testing sessions'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Boundary Value Analysis & Equivalence Class Partitioning with Examples', 'Defect Severity vs Priority Scenarios (High Severity Low Priority, Low Severity High Priority)', 'Smoke Testing vs Sanity Testing vs Regression Testing', 'API Status Codes & Testing Error Handling (400, 401, 403, 404, 500)', 'Writing Comprehensive Test Cases for Everyday Objects (e.g., Pen, Elevator, Login Screen)'],
    sampleQuestions: [
      {
        question: 'Explain the difference between Defect Severity and Defect Priority and provide a real-world scenario of High Severity, Low Priority and Low Severity, High Priority.',
        difficulty: 'Beginner',
        topic: 'QA Fundamentals',
        expectedPoints: ['Severity reflects the technical impact on system functionality', 'Priority reflects the business urgency of fixing the defect', 'High Severity Low Priority: A crash that occurs only in an obscure legacy OS version used by < 0.01% of users', 'Low Severity High Priority: Company logo is misspelled on the public homepage header'],
        explanation: 'Defect Severity measures the technical impact on application stability (e.g. crash, data loss). Defect Priority measures the business urgency for resolution. An example of High Severity, Low Priority is a complete crash occurring only on Windows 7 32-bit when a rare setting is enabled. An example of Low Severity, High Priority is a typo in the CEO name or company logo on the main landing page, which has zero functional impact but urgent brand reputation urgency.',
        followUp: 'How do you prioritize regression test suites when release schedules are compressed?'
      }
    ],
    codingPracticeAreas: ['Test Case Writing Scenarios', 'Basic SQL Data Verification', 'API Validation Logic'],
    practicalProjects: [{ title: 'Comprehensive Test Suite & Bug Triage for E-Commerce Checkout', description: 'End-to-end test documentation including test plan, 50+ detailed test cases, Postman API collections, and bug reports for payment checkout.', suggestedTech: ['TestRail / Jira', 'Postman', 'PostgreSQL', 'Chrome DevTools'], keyFeatures: ['Boundary value test matrix', 'Automated Postman test assertions', 'Defect triage matrix'] }],
    scenarioQuestions: ['You are given 2 hours to test a major payment checkout feature before an emergency production deployment. How do you prioritize your testing efforts?'],
    behavioralQuestions: ['Describe a time a developer pushed back and insisted that a critical bug you filed was "working as designed". How did you resolve the disagreement?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Testing Principles & Test Case Design', duration: 'Weeks 1-2', topics: ['Software Testing Life Cycle (STLC) and testing types', 'Black box test design: Boundary Value Analysis, Equivalence Partitioning, Decision Tables', 'Defect lifecycle, writing reproducible bug reports in Jira'], milestones: ['Write a 40-case test suite for a shopping cart feature', 'Execute manual exploratory testing on a live web app'] },
      { phase: 'Phase 2: API Testing & SQL Verification', duration: 'Weeks 3-4', topics: ['REST API testing with Postman: Headers, Payloads, Status Codes', 'Postman test scripts and environment variables', 'Database testing with SQL joins and data assertions'], milestones: ['Create an automated Postman collection with test assertions', 'Write SQL queries to verify backend data updates'] },
      { phase: 'Phase 3: Test Strategy & Mock Interviews', duration: 'Weeks 5-6', topics: ['Writing test plans and risk-based testing strategies', 'QA scenario questions and everyday object testing', 'QA engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 QA mock interview sessions', 'Present a complete test plan for an end-to-end user workflow'] }
    ],
    relatedRoles: ['Automation Test Engineer', 'Performance Test Engineer', 'Technical Support Engineer', 'Product Manager'],
    transferableSkills: ['Quality Mindset', 'Attention to Detail', 'API Testing', 'Defect Investigation'],
    assessmentCategories: ['Technical', 'QA Problem Solving', 'Test Case Design', 'Behavioral']
  },
  {
    title: 'Automation Test Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Designs, implements, and maintains robust automated test frameworks for web, mobile, and API layers to accelerate software delivery and ensure continuous quality.',
    responsibilities: ['Build and maintain scalable test automation frameworks using Selenium, Cypress, or Playwright', 'Automate REST API regression test suites using RestAssured or Supertest', 'Integrate automated test runs into CI/CD pipelines (GitHub Actions, Jenkins)', 'Analyze test execution failures, eliminate flaky tests, and report quality metrics'],
    requiredSkills: ['Test Automation (Selenium / Cypress / Playwright)', 'Core Language (Java / TypeScript / Python)', 'API Automation (RestAssured / Requests)', 'Test Frameworks (TestNG / JUnit / Jest)', 'Git', 'CI/CD Integration'],
    preferredSkills: ['Page Object Model (POM)', 'BDD (Cucumber / Gherkin)', 'Docker for Test Execution', 'Mobile Automation (Appium)', 'Parallel Test Execution'],
    coreFundamentals: ['Page Object Model (POM) Design Pattern', 'Locators Strategy (CSS Selectors vs XPath)', 'Explicit vs Implicit Waits & Synchronization', 'Data-Driven & Keyword-Driven Testing', 'Handling Flaky Tests & Test Reporting'],
    toolsAndTechnologies: ['Playwright / Cypress', 'Selenium WebDriver', 'TestNG / JUnit', 'Postman', 'Git', 'Jenkins / GitHub Actions'],
    competencyLevels: {
      beginner: { description: 'Able to write automated UI scripts with Playwright or Selenium, handle basic locators, and write assertions in TestNG or Jest.', expectations: ['Write UI test scripts for login and form submission', 'Use explicit waits to handle dynamic elements', 'Run test suites locally and generate test reports'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in Page Object Model (POM) frameworks, API test automation, data-driven testing with Excel/JSON, and CI/CD integration.', expectations: ['Architect modular POM framework from scratch', 'Integrate automated API tests with RestAssured or Axios', 'Execute test suites in parallel in headless CI pipelines'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise test automation architecture, distributed test grids, self-healing test automation, and mobile test pipelines.', expectations: ['Design scalable distributed test infrastructure (Selenium Grid/Playwright)', 'Eliminate test flakiness across thousands of automated regression tests', 'Lead test automation strategy and mentor automation engineers'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Page Object Model (POM) Architecture & Benefits', 'Implicit Wait vs Explicit Wait vs Fluent Wait in Selenium', 'XPath vs CSS Selector Performance & Robustness', 'Handling Dynamic Elements, iFrames, and Multiple Browser Windows', 'Overcoming and Debugging Flaky Tests in CI Pipelines'],
    sampleQuestions: [
      {
        question: 'Explain why using Thread.sleep() is considered an antipattern in test automation and compare Implicit Wait versus Explicit Wait.',
        difficulty: 'Beginner',
        topic: 'Test Automation Best Practices',
        expectedPoints: ['Thread.sleep() halts the thread unconditionally, slowing down execution when elements appear early and failing if elements appear late', 'Implicit Wait applies globally to all findElement calls, waiting up to a fixed timeout', 'Explicit Wait targets specific conditions (visibilityOf, elementToBeClickable) dynamically', 'Explicit waits provide optimal test speed and reliability without flaky failures'],
        explanation: 'Thread.sleep() pauses execution unconditionally for a fixed duration regardless of when the element renders, creating artificially slow and fragile tests. Implicit Wait sets a global timeout for the driver lifecycle, polling the DOM until an element is found. Explicit Wait is applied on a per-element basis with dynamic ExpectedConditions (e.g. elementToBeClickable), returning immediately as soon as the condition is satisfied to maintain test speed and resilience.',
        followUp: 'How does Playwright auto-waiting mechanism fundamentally eliminate explicit wait boilerplate?'
      }
    ],
    codingPracticeAreas: ['String Parsing', 'Array Operations', 'Object-Oriented Design in Java/TypeScript'],
    practicalProjects: [{ title: 'Hybrid Playwright Automation Framework with CI/CD', description: 'End-to-end test framework utilizing Playwright, TypeScript, Page Object Model, parallel execution, and automated GitHub Actions HTML reports.', suggestedTech: ['Playwright', 'TypeScript', 'GitHub Actions', 'Docker'], keyFeatures: ['Page Object Model structure', 'Parallel cross-browser execution', 'Automated video & trace capture on failure'] }],
    scenarioQuestions: ['Your automated test suite has a 15% flakiness rate in CI pipelines where tests fail intermittently without code changes. How do you systematically isolate and fix the root causes?'],
    behavioralQuestions: ['Tell me about a time developers were skeptical about test automation slowing down their sprint cadence. How did you demonstrate value?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Programming & WebDriver Fundamentals', duration: 'Weeks 1-2', topics: ['Core Java / TypeScript object-oriented programming', 'Selenium WebDriver / Playwright architecture and locators (CSS, XPath)', 'Handling dropdowns, alerts, iFrames, and dynamic waits'], milestones: ['Write automated test suite for an e-commerce demo site', 'Solve 20 coding challenges in Java/TypeScript'] },
      { phase: 'Phase 2: Framework Architecture & API Automation', duration: 'Weeks 3-4', topics: ['Page Object Model (POM) and Data-Driven Testing (JSON, Excel)', 'API test automation with RestAssured or Playwright API testing', 'Test runners: TestNG annotations, assertions, and parallel execution'], milestones: ['Build a complete POM framework from scratch', 'Integrate API assertion tests with status code checks'] },
      { phase: 'Phase 3: CI/CD Integration & Mock Interviews', duration: 'Weeks 5-6', topics: ['Headless browser execution in Docker and GitHub Actions', 'Test reporting with Allure and Playwright HTML reports', 'Automation test engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 automation engineer mock interview sessions', 'Configure automated test execution trigger on pull requests'] }
    ],
    relatedRoles: ['QA Engineer', 'Performance Test Engineer', 'Software Engineer', 'DevOps Engineer'],
    transferableSkills: ['Test Automation Architecture', 'Object-Oriented Programming', 'CI/CD Integration', 'API Testing'],
    assessmentCategories: ['Technical', 'Automation Framework Design', 'Problem Solving', 'Behavioral']
  },
  {
    title: 'Performance Test Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Evaluates and benchmarks application speed, responsiveness, scalability, and resource utilization under extreme load, stress, and endurance conditions.',
    responsibilities: ['Design and execute load, stress, endurance, and spike tests using JMeter, k6, or Gatling', 'Identify performance bottlenecks across web servers, application tiers, and database queries', 'Monitor system resource utilization (CPU, memory, thread pools, disk I/O) during load tests', 'Collaborate with developers and SREs to tune server configurations and optimize response latencies'],
    requiredSkills: ['Performance Testing Tools (JMeter / k6 / Gatling)', 'Performance Metrics (p95, p99, Throughput, Error Rate)', 'Monitoring Tools (Grafana, Dynatrace, New Relic)', 'HTTP Protocol & API Testing', 'SQL Query Profiling', 'Linux Performance Commands'],
    preferredSkills: ['Scripting (JavaScript for k6 / Groovy for JMeter)', 'Distributed Load Testing', 'JVM Performance Tuning (JConsole / VisualVM)', 'Database Indexing'],
    coreFundamentals: ['Performance Test Types (Load, Stress, Endurance, Spike, Volume)', 'Latency Percentiles (Average vs Median vs p90 vs p95 vs p99)', 'Throughput (TPS / RPS) & Little Law', 'Bottleneck Identification (CPU, Memory, Network, DB Connection Pool)', 'Thread Pools, Connection Pools & Queue Saturation'],
    toolsAndTechnologies: ['Apache JMeter', 'k6 by Grafana', 'Grafana / Prometheus', 'Dynatrace', 'Linux CLI', 'Postman'],
    competencyLevels: {
      beginner: { description: 'Able to create load test scripts in JMeter or k6, record user workflows, execute baseline tests, and analyze response time graphs.', expectations: ['Record and parameterize user test scripts in JMeter/k6', 'Execute baseline load tests and measure response times', 'Interpret basic throughput and error percentage metrics'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in distributed load testing, correlation of dynamic session tokens, JVM memory profiling, and database bottleneck isolation.', expectations: ['Correlate dynamic tokens using regular expressions and JSON extractors', 'Execute endurance and spike tests to identify memory leaks', 'Analyze server CPU/memory graphs in Grafana during test execution'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise performance engineering, capacity planning, kernel TCP tuning, database lock profiling, and continuous performance testing.', expectations: ['Integrate performance testing into CI/CD quality gates', 'Diagnose database connection pool starvation and slow query plans', 'Lead capacity planning for peak mega-traffic events (e.g. Black Friday)'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Why Average Response Time is Misleading compared to p95 / p99 Percentiles', 'Difference between Load Testing, Stress Testing, Endurance Testing, and Spike Testing', 'Correlating Dynamic Session Tokens in JMeter / k6', 'Database Connection Pool Exhaustion & Thread Contention', 'Little Law (L = λ * W) Application in Performance Modeling'],
    sampleQuestions: [
      {
        question: 'Explain why reporting Average Response Time is dangerous in performance testing, and why percentiles like p95 and p99 are essential.',
        difficulty: 'Beginner',
        topic: 'Performance Metrics',
        expectedPoints: ['Average hides outliers and tail latency experienced by significant user segments', 'A fast 90% of requests (e.g. 10ms) masks a catastrophic 10% (e.g. 8000ms)', 'p95 and p99 measure the experience of the slowest 5% and 1% of transactions', 'Tail latency often correlates with the highest-value transactions (checkout, search)'],
        explanation: 'Average response time is easily skewed by a large volume of fast, simple requests (e.g. cached landing pages), masking severe latency degradation on complex transactions. For instance, if 95% of users get 50ms responses but 5% wait 10 seconds, the average might appear acceptable at 550ms while 1 in 20 customers experiences a timeout. Percentiles (p95, p99) accurately quantify tail latency and reveal edge-case lock contention or garbage collection stalls.',
        followUp: 'How does Coordinated Omission distort latency percentiles during benchmark tests?'
      }
    ],
    codingPracticeAreas: ['JavaScript (k6 Scripts)', 'Groovy / BeanShell in JMeter', 'Regular Expression Correlation'],
    practicalProjects: [{ title: 'Automated CI Performance Testing Pipeline with k6 & Grafana', description: 'Continuous performance testing suite using k6, executing automated load and spike tests in GitHub Actions with real-time Grafana telemetry.', suggestedTech: ['k6', 'JavaScript', 'Prometheus', 'Grafana', 'Docker'], keyFeatures: ['Performance thresholds (p95 < 200ms)', 'Spike test scenario', 'Automated CI failure on SLA breach'] }],
    scenarioQuestions: ['During a 10,000 concurrent user load test, throughput plateaus at 800 RPS and response times degrade rapidly, but server CPU utilization stays below 25%. What subsystems do you investigate first?'],
    behavioralQuestions: ['Tell me about a time performance test results delayed a production launch. How did you work with development leads to resolve the bottleneck?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Performance Testing Fundamentals', duration: 'Weeks 1-2', topics: ['Test types: Load, Stress, Endurance, Spike, and Breakpoint', 'Performance metrics: Throughput, Latency, Error Rate, p90/p95/p99 percentiles', 'JMeter and k6 installation, test recording, and basic assertions'], milestones: ['Record and execute a 100-user load test scenario', 'Explain all performance test types with real-world examples'] },
      { phase: 'Phase 2: Scripting, Correlation & Monitoring', duration: 'Weeks 3-4', topics: ['Dynamic correlation (Regex, JSONPath, CSS extractors)', 'Server-side monitoring: CPU, RAM, Disk I/O, Network, and DB connections', 'Distributed load testing with multiple load generator agents'], milestones: ['Correlate dynamic authentication tokens in k6/JMeter', 'Monitor server resource utilization during endurance tests'] },
      { phase: 'Phase 3: Bottleneck Analysis & Mock Interviews', duration: 'Weeks 5-6', topics: ['Bottleneck root-cause isolation (Database, Thread Pool, Garbage Collection)', 'Performance engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 performance test mock interview sessions', 'Diagnose simulated connection pool exhaustion bottleneck'] }
    ],
    relatedRoles: ['Automation Test Engineer', 'Site Reliability Engineer', 'Backend Developer', 'DevOps Engineer'],
    transferableSkills: ['Capacity Planning', 'Bottleneck Root-Cause Analysis', 'Load Test Scripting', 'Server Performance Telemetry'],
    assessmentCategories: ['Technical', 'Performance Problem Solving', 'Scenario Analysis', 'Behavioral']
  },
  {
    title: 'Embedded Systems Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Designs, develops, and debugs low-level software that directly controls physical hardware devices, microcontrollers, and microprocessors with real-time constraints.',
    responsibilities: ['Develop embedded firmware in C and Modern C++ for ARM Cortex microcontrollers', 'Write low-level device drivers for communication protocols (I2C, SPI, UART, CAN)', 'Implement Real-Time Operating System (RTOS) tasks, queues, and semaphores', 'Debug hardware interfaces using logic analyzers, oscilloscopes, and JTAG/SWD debuggers'],
    requiredSkills: ['Embedded C', 'Microcontrollers (ARM Cortex-M / STM32 / ESP32)', 'Communication Protocols (I2C, SPI, UART, CAN)', 'RTOS (FreeRTOS)', 'Hardware Debugging (Oscilloscope, Logic Analyzer)', 'Git'],
    preferredSkills: ['Embedded C++', 'Linux Device Drivers', 'BLE / Wi-Fi Protocols', 'Low-Power Optimization', 'Memory-Mapped I/O (MMIO)'],
    coreFundamentals: ['Bitwise Manipulation & Bitmasks', 'Memory-Mapped Registers & Peripheral Control', 'Interrupt Handling (Interrupt Service Routines - ISRs)', 'The volatile Keyword & Memory Barriers', 'Bare-Metal vs RTOS Architecture', 'Watchdog Timers & Power Modes'],
    toolsAndTechnologies: ['STM32CubeIDE / Keil', 'FreeRTOS', 'Logic Analyzer (Saleae)', 'Oscilloscope', 'JTAG / ST-Link', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to write bare-metal C programs for microcontrollers, toggle GPIOs, configure timers, and read sensors over I2C/SPI.', expectations: ['Configure microcontrollers using registers or HAL libraries', 'Write Interrupt Service Routines without blocking calls', 'Implement bitwise operations for peripheral registers'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in FreeRTOS multitasking, writing custom peripheral drivers, low-power sleep modes, and diagnosing bus contention with logic analyzers.', expectations: ['Design multi-task FreeRTOS applications with mutexes and queues', 'Write non-blocking interrupt-driven drivers for SPI/I2C/CAN', 'Measure and optimize microcontroller battery consumption'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of custom bootloaders, secure firmware updates (FOTA), hardware-software co-design, real-time deterministic latency, and compliance.', expectations: ['Design fail-safe dual-bank flash bootloaders for OTA updates', 'Diagnose complex hardware timing violations and race conditions', 'Lead embedded architecture for safety-critical systems'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['The volatile Keyword & Preventing Compiler Register Caching', 'Rules for Writing Interrupt Service Routines (ISRs)', 'I2C vs SPI vs UART vs CAN Protocol Trade-offs', 'Watchdog Timer Operation & Windowed Watchdogs', 'Priority Inversion & Priority Inheritance in RTOS'],
    sampleQuestions: [
      {
        question: 'Explain why the volatile keyword is necessary in embedded C when declaring variables shared between an Interrupt Service Routine (ISR) and main loop.',
        difficulty: 'Beginner',
        topic: 'Embedded C Fundamentals',
        expectedPoints: ['Tells the compiler that variable value can change at any time outside the current program flow', 'Prevents compiler optimization from caching the value in a CPU register', 'Forces the CPU to read the variable fresh from memory on every access', 'Essential for hardware memory-mapped registers, ISR flags, and multithreaded shared variables'],
        explanation: 'In embedded systems, the compiler optimizes loops by caching variables in CPU registers if it sees no code within the loop modifying them. An ISR modifies variables asynchronously in response to hardware interrupts. Without volatile, the compiler caches the old value in a register, causing the main loop to miss state updates indefinitely. Declaring the variable volatile forces the compiler to generate read instructions directly from memory on every access.',
        followUp: 'Why should you never call printf() or dynamic memory allocation (malloc) inside an ISR?'
      }
    ],
    codingPracticeAreas: ['Bit Manipulation', 'Pointers & Struct Padding', 'Circular Ring Buffers', 'State Machines'],
    practicalProjects: [{ title: 'Autonomous Environmental Sensor Node with FreeRTOS & BLE', description: 'Ultra-low power STM32/ESP32 sensor node reading temperature and pressure over I2C, transmitting via BLE, with deep sleep cycles.', suggestedTech: ['C / C++', 'STM32 / ESP32', 'FreeRTOS', 'I2C', 'Bluetooth Low Energy'], keyFeatures: ['Deep sleep power management', 'Interrupt-driven sensor reads', 'FreeRTOS task scheduling'] }],
    scenarioQuestions: ['An embedded device resets unexpectedly every 4 to 6 hours in the field. Walk me through your diagnostic strategy to isolate the root cause.'],
    behavioralQuestions: ['Describe a time you collaborated with hardware board designers to troubleshoot an intermittent signal integrity or power issue.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Embedded C & Microcontroller Primitives', duration: 'Weeks 1-2', topics: ['Bitwise manipulation, bitmasks, and register configuration', 'Pointers, memory alignment, and the volatile keyword', 'GPIOs, Timers, Interrupts, and ISR best practices'], milestones: ['Write a bare-metal timer interrupt driver in C', 'Solve 25 bit-manipulation coding challenges'] },
      { phase: 'Phase 2: Serial Protocols & FreeRTOS', duration: 'Weeks 3-4', topics: ['I2C, SPI, UART, and CAN protocol mechanics', 'FreeRTOS task creation, queues, semaphores, and mutexes', 'Debugging hardware signals with logic analyzer'], milestones: ['Write an interrupt-driven SPI sensor driver', 'Build a multi-task FreeRTOS application'] },
      { phase: 'Phase 3: Low Power, Bootloaders & Mock Interviews', duration: 'Weeks 5-6', topics: ['Low-power sleep modes and battery current profiling', 'Firmware Over-The-Air (FOTA) bootloader concepts', 'Embedded systems mock interviews on CareerCompass AI'], milestones: ['Complete 5 embedded engineering mock interview sessions', 'Design a fail-safe dual-bank OTA bootloader architecture'] }
    ],
    relatedRoles: ['Firmware Engineer', 'IoT Engineer', 'Robotics Software Engineer', 'C++ Developer'],
    transferableSkills: ['Low-Level Hardware Control', 'Bit Manipulation', 'Real-Time Operating Systems (RTOS)', 'Hardware-Software Debugging'],
    assessmentCategories: ['Technical', 'Embedded Problem Solving', 'Hardware Architecture', 'Behavioral']
  },
  {
    title: 'Firmware Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Specializes in authoring, optimizing, and securing the low-level code that resides in non-volatile flash memory, controlling silicon hardware, chipsets, and peripheral boards.',
    responsibilities: ['Author low-level firmware in C and Assembly for microcontrollers and system-on-chip (SoC) platforms', 'Design and implement secure bootloaders and cryptographic firmware updates (FOTA)', 'Develop device drivers for hardware accelerators, flash memory, and communication buses', 'Collaborate with silicon validation teams during chip tape-out and board bring-up'],
    requiredSkills: ['C / Modern C++', 'ARM Architecture & Assembly', 'Bootloader Development & Flash Memory', 'Device Drivers (SPI, I2C, PCIe, USB)', 'RTOS & Bare-Metal', 'Hardware Debugging (JTAG/GDB)'],
    preferredSkills: ['Cryptographic Security (Secure Boot, TrustZone)', 'Low-Power Optimization', 'Python Automation for Hardware Testing', 'Linux Device Drivers'],
    coreFundamentals: ['Flash Memory Architecture (NOR vs NAND, Sector Erasing, Wear Leveling)', 'Secure Boot & Cryptographic Signature Verification', 'ARM Exception & Interrupt Handling Modes', 'Memory-Mapped I/O & DMA (Direct Memory Access)', 'Board Bring-Up & Hardware Schematic Reading'],
    toolsAndTechnologies: ['JTAG / J-Link', 'GDB', 'Logic Analyzer', 'GCC Toolchain', 'Oscilloscope', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to write clean C firmware, configure hardware peripherals, write basic SPI/UART drivers, and debug code using JTAG.', expectations: ['Write modular firmware modules in C', 'Configure peripheral registers from technical reference manuals', 'Debug register values with GDB and JTAG'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in custom bootloaders, flash memory wear-leveling, DMA transfer controllers, and board bring-up testing.', expectations: ['Design and flash custom bootloaders', 'Configure Direct Memory Access (DMA) for high-speed transfers', 'Perform initial board bring-up on newly manufactured PCBs'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of secure enclave architectures (ARM TrustZone), cryptographic verification, power-state transitions, and silicon validation.', expectations: ['Architect hardware-enforced Secure Boot with hardware root of trust', 'Lead silicon bring-up and debug deep timing anomalies', 'Define company firmware security and update standards'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Secure Boot Architecture & Public Key Signature Verification', 'Direct Memory Access (DMA) Controllers & Cache Incoherency Risks', 'Flash Memory Characteristics (Read vs Write vs Erase Cycles, Wear Leveling)', 'ARM Exception Vector Table & Context Switching', 'Board Bring-Up Methodology from Zero State'],
    sampleQuestions: [
      {
        question: 'Explain how Direct Memory Access (DMA) works in a microcontroller, and what cache coherency issue arises when CPU cache is enabled during DMA transfers.',
        difficulty: 'Intermediate',
        topic: 'Hardware-Software Interfacing',
        expectedPoints: ['DMA controller moves data directly between peripherals and RAM without CPU intervention', 'Frees up CPU to execute other tasks during heavy I/O transfers', 'Cache coherency issue: CPU cache may hold dirty modified data not yet flushed to physical RAM before DMA transmits', 'Or DMA updates physical RAM while CPU continues reading stale cached data', 'Resolved by flushing/invalidating cache lines before and after DMA operations'],
        explanation: 'DMA allows peripherals (like SPI or Ethernet) to transfer blocks of data directly to/from physical RAM without consuming CPU cycles for every byte. When a processor cache is enabled, cache coherency problems occur: if the CPU writes data, it might remain in cache and not physical RAM before DMA transmits; conversely, if DMA writes to RAM, the CPU might read stale data from its cache. Engineers must explicitly flush dirty cache lines before outbound DMA and invalidate cache lines after inbound DMA.',
        followUp: 'How does a circular DMA buffer work for streaming audio or sensor data without data loss?'
      }
    ],
    codingPracticeAreas: ['C Pointer Arithmetic', 'Bit Manipulation', 'State Machines', 'Circular Buffer Implementation'],
    practicalProjects: [{ title: 'Secure Cryptographic Dual-Bank Bootloader for ARM Cortex-M', description: 'Custom firmware bootloader implementing dual-bank flash partitioning, cryptographic SHA-256/ECDSA signature verification, and automated rollback.', suggestedTech: ['C', 'ARM Cortex-M', 'JTAG / OpenOCD', 'Python Update Tool'], keyFeatures: ['Cryptographic image verification', 'Atomic bank swapping', 'Fail-safe rollback'] }],
    scenarioQuestions: ['A newly manufactured prototype board arrives from the factory. When powered on, the processor does not respond over JTAG. How do you systematically isolate whether the issue is power, clock, reset, or silicon soldering?'],
    behavioralQuestions: ['Tell me about a high-pressure board bring-up or firmware release where hardware errata forced you to implement a software workaround.'],
    preparationRoadmap: [
      { phase: 'Phase 1: ARM Architecture & Advanced C', duration: 'Weeks 1-2', topics: ['ARM Cortex-M architecture, exception vectors, and assembly', 'Flash memory organization (pages, sectors, wear leveling)', 'Direct Memory Access (DMA) and interrupt controllers'], milestones: ['Write a circular DMA UART buffer driver in C', 'Solve 25 low-level C coding problems'] },
      { phase: 'Phase 2: Bootloaders & Secure Boot', duration: 'Weeks 3-4', topics: ['Custom bootloader design and dual-bank flash memory', 'Secure Boot principles: Cryptographic hashes and digital signatures', 'Board bring-up methodology and schematic analysis'], milestones: ['Build a working secondary bootloader with bank switching', 'Verify cryptographic image signatures before execution'] },
      { phase: 'Phase 3: Hardware Diagnostics & Mock Interviews', duration: 'Weeks 5-6', topics: ['Cache coherency, memory barriers, and power management', 'Firmware engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 firmware engineer mock interview sessions', 'Troubleshoot simulated board bring-up failure in mock interview'] }
    ],
    relatedRoles: ['Embedded Systems Engineer', 'Robotics Software Engineer', 'IoT Engineer', 'C++ Developer'],
    transferableSkills: ['Firmware Architecture', 'Hardware-Software Interfacing', 'Cryptographic Secure Boot', 'Board Bring-Up'],
    assessmentCategories: ['Technical', 'Firmware Problem Solving', 'Hardware Diagnostics', 'Behavioral']
  },
  {
    title: 'IoT Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Develops end-to-end Internet of Things (IoT) ecosystems, bridging embedded hardware devices, edge computing, wireless sensor networks, and cloud telemetry ingestion.',
    responsibilities: ['Develop embedded firmware for connected IoT devices (ESP32, STM32, Nordic nRF)', 'Implement lightweight wireless communication protocols (MQTT, CoAP, BLE, LoRaWAN, Zigbee)', 'Design cloud device twins, provisioning, and fleet management on AWS IoT Core or Azure IoT', 'Optimize device battery life, memory usage, and payload sizes with protocol buffers or CBOR'],
    requiredSkills: ['Embedded C / C++', 'IoT Protocols (MQTT, CoAP, HTTP)', 'Wireless Technologies (BLE, Wi-Fi, LoRaWAN)', 'Cloud IoT (AWS IoT Core / Azure IoT Hub)', 'Python / Node.js', 'Git'],
    preferredSkills: ['Edge Computing / TinyML', 'Device Security (X.509 Certificates, Secure Elements)', 'FreeRTOS / Zephyr RTOS', 'Docker / Linux Gateway'],
    coreFundamentals: ['MQTT Publish-Subscribe Architecture & QoS Levels (0, 1, 2)', 'Low-Power Wireless Networks (LoRaWAN, Zigbee, Thread, BLE)', 'Device Shadow / Digital Twin Mechanics', 'IoT Security: Device Identity, TLS Mutual Authentication (mTLS)', 'Payload Compression & Serialization (CBOR, Protobuf)'],
    toolsAndTechnologies: ['ESP-IDF / PlatformIO', 'Mosquitto MQTT Broker', 'AWS IoT Core', 'Wireshark', 'FreeRTOS / Zephyr', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to connect microcontrollers to Wi-Fi, publish and subscribe to MQTT topics, read sensors, and send telemetry to cloud services.', expectations: ['Connect ESP32/Nordic to Wi-Fi/BLE', 'Publish sensor telemetry to an MQTT broker', 'Handle basic reconnection logic on network drop'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in battery current optimization, secure device provisioning with X.509 certificates, Zephyr RTOS, and cloud device shadows.', expectations: ['Implement MQTT with TLS mutual authentication (mTLS)', 'Design low-power sleep state schedules for multi-year battery life', 'Implement Cloud Device Shadow synchronization'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of massive fleet management (100k+ devices), Over-The-Air (OTA) updates, edge AI inference (TinyML), and mesh networking architectures.', expectations: ['Architect resilient fleet-wide FOTA update systems with phased rollouts', 'Deploy TinyML machine learning models to microcontrollers', 'Lead enterprise IoT security architecture and hardware root of trust'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['MQTT Architecture & Quality of Service (QoS 0, 1, 2) Trade-offs', 'TLS Mutual Authentication (mTLS) with X.509 Device Certificates', 'LoRaWAN vs Cellular (NB-IoT / LTE-M) vs BLE Mesh for IoT Deployments', 'Device Shadow / Digital Twin State Synchronization', 'Power Optimization Strategies for Battery-Powered Sensor Nodes'],
    sampleQuestions: [
      {
        question: 'Explain the three Quality of Service (QoS) levels in the MQTT protocol and the network overhead trade-offs of each.',
        difficulty: 'Beginner',
        topic: 'IoT Networking Protocols',
        expectedPoints: ['QoS 0 (At most once): Fire and forget, no acknowledgment, lowest overhead', 'QoS 1 (At least once): Guarantees delivery via PUBACK, but duplicates can occur on network retry', 'QoS 2 (Exactly once): Guarantees exactly one delivery using a 4-step handshake (PUBLISH, PUBREC, PUBREL, PUBCOMP), highest latency and bandwidth', 'Select QoS based on battery/bandwidth constraints vs data criticality'],
        explanation: 'MQTT provides three QoS levels: QoS 0 (At most once) sends a packet with no response, suitable for high-frequency telemetry where occasional dropped packets are harmless. QoS 1 (At least once) ensures message delivery through a PUBACK acknowledgment from the receiver; however, retries can cause duplicate messages if acknowledgments are delayed. QoS 2 (Exactly once) is the most reliable and slowest tier, using a four-way handshake (PUBLISH -> PUBREC -> PUBREL -> PUBCOMP) to guarantee no loss and no duplicates, essential for billing or critical state transitions.',
        followUp: 'How does MQTT Keep-Alive and Last Will and Testament (LWT) enable brokers to detect device disconnections?'
      }
    ],
    codingPracticeAreas: ['Embedded C', 'JSON/CBOR Parsing', 'State Machines', 'String Handling'],
    practicalProjects: [{ title: 'End-to-End Smart Agriculture Telemetry Fleet', description: 'Complete IoT system with ESP32 sensor nodes reading soil moisture, transmitting over MQTT with mTLS to AWS IoT Core, visualized on Grafana.', suggestedTech: ['Embedded C (ESP-IDF)', 'AWS IoT Core', 'MQTT / mTLS', 'TimescaleDB', 'Grafana'], keyFeatures: ['Mutual TLS authentication', 'Low-power deep sleep cycles', 'Automated cloud alerts'] }],
    scenarioQuestions: ['A deployed fleet of 5,000 smart meters experiences an unexpected cellular network outage. When connectivity restores, all 5,000 meters attempt to reconnect simultaneously, overwhelming the cloud broker. How do you design client reconnection logic to prevent this thundering herd?'],
    behavioralQuestions: ['Describe how you managed a remote firmware update rollout to customer devices where an unexpected edge case could have bricked physical hardware.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Connected Devices & Protocols', duration: 'Weeks 1-2', topics: ['ESP32 / Nordic architecture and development toolchains', 'MQTT protocol mechanics, QoS levels, and message brokers', 'Sensor interfaces (I2C/SPI) and power measurement basics'], milestones: ['Build a device publishing sensor data to an MQTT broker over TLS', 'Solve 20 embedded coding challenges'] },
      { phase: 'Phase 2: Cloud IoT & Security', duration: 'Weeks 3-4', topics: ['AWS IoT Core / Azure IoT Hub: Device Registry, Shadow, Rules Engine', 'Device security: X.509 certificates, private keys, and hardware secure elements', 'Low-power wireless: BLE advertising, LoRaWAN, and sleep modes'], milestones: ['Implement AWS IoT Device Shadow state synchronization', 'Measure and optimize device current consumption using multimeter'] },
      { phase: 'Phase 3: Fleet Management & Mock Interviews', duration: 'Weeks 5-6', topics: ['Firmware Over-The-Air (FOTA) updates and fleet management', 'IoT System Design (Smart Metering, Connected Fleet, Smart Home)', 'IoT engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 IoT engineer mock interview sessions', 'Design enterprise IoT fleet architecture on whiteboard'] }
    ],
    relatedRoles: ['Embedded Systems Engineer', 'Firmware Engineer', 'Cloud Engineer', 'Robotics Software Engineer'],
    transferableSkills: ['Wireless Protocols', 'Embedded Firmware', 'Cloud IoT Integration', 'Low-Power Architecture'],
    assessmentCategories: ['Technical', 'IoT System Design', 'Problem Solving', 'Behavioral']
  },
  {
    title: 'Computer Vision Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Develops algorithms and deep learning models that allow computers and autonomous systems to extract, process, analyze, and understand visual data from images and video feeds.',
    responsibilities: ['Design and train deep learning vision models for object detection, segmentation, and tracking', 'Implement real-time visual perception pipelines using OpenCV, PyTorch, and TensorRT', 'Optimize vision algorithms for edge devices (NVIDIA Jetson, mobile, embedded cameras)', 'Benchmark and validate model performance (mAP, IoU, inference latency, FPS)'],
    requiredSkills: ['Python', 'OpenCV', 'Deep Learning (PyTorch)', 'Convolutional Neural Networks (CNNs)', 'Object Detection (YOLO, Faster R-CNN)', 'Git', 'Linear Algebra & Calculus'],
    preferredSkills: ['Vision Transformers (ViT)', 'Model Optimization (TensorRT / ONNX)', 'C++ / CUDA', 'Multi-Object Tracking (DeepSORT)', '3D Vision & Point Clouds'],
    coreFundamentals: ['Image Processing Fundamentals (Filtering, Convolutions, Edge Detection)', 'CNN Architectures (ResNet, EfficientNet, MobileNet)', 'Object Detection & Segmentation (YOLO, Mask R-CNN, UNet)', 'Evaluation Metrics (IoU, Precision-Recall, mAP@50-95)', 'Real-Time Edge Optimization (Quantization, Pruning, FPS Bounds)'],
    toolsAndTechnologies: ['PyTorch', 'OpenCV', 'TensorRT', 'Docker', 'NVIDIA Jetson', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to perform image transformations with OpenCV, train basic image classification models in PyTorch, and evaluate accuracy.', expectations: ['Apply image filtering, color conversions, and edge detection', 'Train transfer-learning classification models in PyTorch', 'Explain convolution, pooling, and receptive fields'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in object detection architectures (YOLO), instance segmentation, data augmentation, TensorRT acceleration, and tracking.', expectations: ['Train custom object detection models and evaluate mAP', 'Optimize models for real-time edge inference with TensorRT', 'Implement multi-object tracking in video streams'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of Vision Transformers (ViT), 3D perception (NeRF, Gaussian Splatting), multi-modal foundation models (CLIP), and safety-critical perception.', expectations: ['Architect real-time multi-camera perception pipelines', 'Deploy zero-shot visual reasoning using vision-language models', 'Lead computer vision research and engineering teams'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Math of Convolution Operations, Kernel Sizes, Stride, and Padding', 'Intersection over Union (IoU) & Mean Average Precision (mAP) Calculation', 'YOLO Object Detection Architecture & Non-Maximum Suppression (NMS)', 'Vanishing Gradients in Deep CNNs & ResNet Skip Connections', 'Techniques for Optimizing Model Latency on Embedded GPUs'],
    sampleQuestions: [
      {
        question: 'Explain how Non-Maximum Suppression (NMS) works in object detection pipelines to eliminate duplicate bounding boxes.',
        difficulty: 'Intermediate',
        topic: 'Computer Vision Algorithms',
        expectedPoints: ['Object detectors output multiple overlapping candidate boxes per object with confidence scores', 'Sort all candidate boxes by confidence score descending', 'Select highest confidence box and add to final detections', 'Compute Intersection over Union (IoU) between selected box and all remaining boxes', 'Discard all overlapping boxes whose IoU exceeds the NMS threshold (e.g. 0.5); repeat until list is empty'],
        explanation: 'Object detection models typically predict multiple bounding boxes for a single object. Non-Maximum Suppression (NMS) resolves this redundancy. First, candidate boxes are sorted in descending order of confidence score. The algorithm picks the highest-scoring box, saves it to output, and calculates the Intersection over Union (IoU) with all remaining boxes. Any box whose IoU exceeds a predefined threshold (e.g. 0.45-0.5) is discarded as a duplicate. The process repeats iteratively until all candidate boxes are processed.',
        followUp: 'How does Soft-NMS improve detection of densely packed or occluded objects?'
      }
    ],
    codingPracticeAreas: ['Python Vectorization (NumPy)', 'Matrix Transformations', 'Image Processing Logic'],
    practicalProjects: [{ title: 'Real-Time Edge Multi-Object Tracking Pipeline', description: 'End-to-end perception system integrating fine-tuned YOLOv8, ByteTrack tracking, and TensorRT acceleration processing 60 FPS video.', suggestedTech: ['Python', 'PyTorch', 'OpenCV', 'TensorRT', 'YOLOv8'], keyFeatures: ['60 FPS real-time inference', 'Unique ID object tracking', 'TensorRT INT8 quantization'] }],
    scenarioQuestions: ['An autonomous driving camera model performs with 95% accuracy in daylight but accuracy drops to 52% in heavy rain and glare. How do you systematically address this dataset domain gap?'],
    behavioralQuestions: ['Tell me about a time you optimized a vision model that met accuracy requirements but failed to achieve the necessary frames-per-second (FPS) on target hardware.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Image Processing & CNNs', duration: 'Weeks 1-2', topics: ['OpenCV image transformations, convolutions, and color spaces', 'Linear algebra for computer vision: Matrices, Homographies, SVD', 'CNN architecture math: Kernels, Stride, Padding, and ResNet skip connections'], milestones: ['Implement 2D convolution kernel from scratch in NumPy', 'Train a transfer-learning classifier with PyTorch'] },
      { phase: 'Phase 2: Object Detection & Edge Optimization', duration: 'Weeks 3-4', topics: ['Object detection paradigms (One-stage YOLO vs Two-stage Faster R-CNN)', 'Loss functions: Focal Loss, GIoU/CIoU, and Non-Maximum Suppression', 'Model acceleration with ONNX Runtime and TensorRT'], milestones: ['Train custom YOLO model on a domain dataset', 'Optimize model to run at > 30 FPS on edge device'] },
      { phase: 'Phase 3: Advanced Vision & Mock Interviews', duration: 'Weeks 5-6', topics: ['Vision Transformers (ViT), Segmentation (Mask R-CNN), and Multi-Object Tracking', 'Computer vision mock interviews on CareerCompass AI'], milestones: ['Complete 5 computer vision mock interview sessions', 'Design real-time multi-camera perception architecture'] }
    ],
    relatedRoles: ['Machine Learning Engineer', 'AI Engineer', 'Robotics Software Engineer', 'Data Scientist'],
    transferableSkills: ['Deep Learning Architecture', 'Image Processing & Linear Algebra', 'Real-Time Edge Optimization', 'Model Benchmarking'],
    assessmentCategories: ['Technical', 'Computer Vision Case Study', 'Problem Solving', 'Behavioral']
  },
  {
    title: 'Robotics Software Engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Develops software for autonomous robots, encompassing sensor fusion, state estimation, localization and mapping (SLAM), motion planning, and motor control.',
    responsibilities: ['Develop robotics software modules using Robot Operating System (ROS / ROS 2) and C++', 'Implement sensor fusion (Kalman Filters) fusing IMU, LiDAR, wheel odometry, and cameras', 'Design motion planning, obstacle avoidance, and trajectory tracking algorithms', 'Simulate and validate robotic behavior in Gazebo / Isaac Sim before real-world deployment'],
    requiredSkills: ['C++', 'Python', 'ROS / ROS 2', 'Linear Algebra & Kinematics', 'State Estimation (Kalman Filters)', 'Linux', 'Git'],
    preferredSkills: ['SLAM (Simultaneous Localization and Mapping)', 'Motion Planning (A*, RRT*, Trajectory Optimization)', 'Simulation (Gazebo / Isaac Sim)', 'Embedded Linux / C++17', 'Control Theory (PID, MPC)'],
    coreFundamentals: ['Robot Operating System (ROS 2 Nodes, Topics, Services, Actions)', 'Kinematics & Coordinate Frame Transforms (TF2, Quaternions)', 'Sensor Fusion & Extended Kalman Filter (EKF)', 'Path Finding & Motion Planning Algorithms', 'Real-Time Linux (PREEMPT_RT) & Hardware Interfacing'],
    toolsAndTechnologies: ['ROS 2 (Humble/Iron)', 'C++', 'Gazebo / Isaac Sim', 'Linux', 'RViz', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to write ROS 2 nodes in C++ and Python, manage publish-subscribe messaging, and configure basic simulated robots in Gazebo.', expectations: ['Create ROS 2 nodes with publisher/subscriber interfaces', 'Perform coordinate frame transformations with TF2', 'Visualize sensor data in RViz'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in sensor fusion with Extended Kalman Filters, implementing path planning (A*, RRT*), and tuning PID / MPC controllers.', expectations: ['Implement sensor fusion fusing LiDAR and IMU odometry', 'Develop motion planning pipelines for mobile robots', 'Tune motor control loops with feedback controllers'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of 3D visual-inertial SLAM, trajectory optimization, whole-body humanoid control, and safety-critical real-time robotics architectures.', expectations: ['Architect robust SLAM in feature-deprived environments', 'Design model predictive control (MPC) for dynamic robotics', 'Lead autonomous robotics systems integration and deployment'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Kalman Filter (Prediction & Update Steps) & Extended Kalman Filter (EKF)', 'Coordinate Frame Transformations & Rotation Representations (Euler vs Quaternions)', 'A* vs RRT* Motion Planning Trade-offs', 'PID Controller Tuning (Proportional, Integral, Derivative Action)', 'ROS vs ROS 2 Architectural Improvements (DDS Middleware, Real-Time Support)'],
    sampleQuestions: [
      {
        question: 'Explain why Quaternions are preferred over Euler Angles (Roll, Pitch, Yaw) for 3D rotations in robotics, and what Gimbal Lock is.',
        difficulty: 'Intermediate',
        topic: 'Robotics Kinematics',
        expectedPoints: ['Euler angles suffer from Gimbal Lock where two rotational axes align, losing one degree of freedom', 'Quaternions represent rotations as a 4D complex number with no singularities', 'Quaternions allow smooth spherical linear interpolation (SLERP) without numerical instabilities', 'Quaternions avoid expensive trigonometric functions in repeated transformations'],
        explanation: 'Euler angles describe orientation through three successive rotations around designated axes. When two rotation axes become parallel (e.g. pitch reaches +/- 90 degrees), a phenomenon called Gimbal Lock occurs, collapsing three degrees of freedom into two and causing catastrophic loss of orientation control. Quaternions represent rotations as a 4-dimensional unit vector, completely eliminating singularities, preventing Gimbal Lock, and enabling efficient spherical linear interpolation (SLERP).',
        followUp: 'How do you convert a 3D coordinate transformation between coordinate frames using ROS 2 TF2?'
      }
    ],
    codingPracticeAreas: ['Modern C++', 'Matrix & Vector Math (Eigen)', 'Path Finding Algorithms (A*, Dijkstra)'],
    practicalProjects: [{ title: 'Autonomous Mobile Robot Navigation with ROS 2 & Nav2', description: 'Autonomous navigation stack utilizing ROS 2, LiDAR SLAM mapping, EKF sensor fusion, and Nav2 path planning in Gazebo simulation.', suggestedTech: ['ROS 2', 'C++', 'Nav2', 'Gazebo', 'RViz', 'Eigen'], keyFeatures: ['Dynamic obstacle avoidance', 'EKF sensor fusion', 'Simulated autonomous navigation'] }],
    scenarioQuestions: ['A mobile robot navigating a warehouse corridor suddenly loses visual landmarks due to dynamic lighting changes, causing its wheel odometry to drift. How does your SLAM and sensor fusion system recover without losing global localization?'],
    behavioralQuestions: ['Tell me about a hardware-software integration challenge you encountered when testing code on a physical robotic prototype.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Kinematics, Math & ROS 2', duration: 'Weeks 1-2', topics: ['Linear algebra for robotics: Matrices, Eigenvalues, Transforms, Quaternions', 'ROS 2 architecture: Nodes, Topics, Services, Actions, and TF2', 'Simulation environments: Gazebo and URDF robot modeling'], milestones: ['Build a differential drive robot simulation in ROS 2 Gazebo', 'Solve 25 kinematic math and C++ coding challenges'] },
      { phase: 'Phase 2: Sensor Fusion & Motion Planning', duration: 'Weeks 3-4', topics: ['Kalman Filters and Extended Kalman Filter (EKF) implementation', 'Motion planning algorithms: A*, RRT*, and Trajectory Generation', 'Feedback control theory: PID and Model Predictive Control (MPC)'], milestones: ['Implement an Extended Kalman Filter fusing IMU and wheel encoders', 'Implement A* path planning algorithm in C++'] },
      { phase: 'Phase 3: Autonomous Navigation & Mock Interviews', duration: 'Weeks 5-6', topics: ['Nav2 stack configuration and SLAM mapping', 'Robotics Software Engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 robotics mock interview sessions', 'Design autonomous mobile robot software architecture on whiteboard'] }
    ],
    relatedRoles: ['Embedded Systems Engineer', 'Computer Vision Engineer', 'Firmware Engineer', 'C++ Developer'],
    transferableSkills: ['Kinematics & Spatial Math', 'ROS 2 Architecture', 'Sensor Fusion', 'Motion Planning Algorithms'],
    assessmentCategories: ['Technical', 'Robotics System Design', 'Problem Solving', 'Behavioral']
  },

  // ==========================================
  // BUSINESS AND PRODUCT (6 Roles)
  // ==========================================
  {
    title: 'Product Manager',
    jobFamily: 'Business and Product',
    overview: 'Drives product strategy, vision, execution, and customer discovery, aligning engineering, design, and business teams to deliver high-impact digital products.',
    responsibilities: ['Define product strategy, roadmaps, and measurable OKRs (Objectives and Key Results)', 'Conduct user research, customer interviews, and competitive market analysis', 'Author detailed Product Requirement Documents (PRDs) and user stories with clear acceptance criteria', 'Partner with engineering and design leads to prioritize sprint backlogs and remove blockers'],
    requiredSkills: ['Product Strategy & Roadmapping', 'User Research & Customer Discovery', 'Data Analytics (SQL / Metrics / KPIs)', 'Agile / Scrum Prioritization (RICE Framework)', 'PRD Writing', 'A/B Testing Methodology'],
    preferredSkills: ['Figma Wireframing', 'Technical Architecture Understanding', 'Go-To-Market (GTM) Strategy', 'Financial Modeling & Pricing'],
    coreFundamentals: ['Product Discovery & Jobs to be Done (JTBD)', 'Prioritization Frameworks (RICE, MoSCoW, Value vs Effort)', 'Key Product Metrics (Acquisition, Activation, Retention, Referral, Revenue - AARRR)', 'Product Requirement Documents (PRD) Structure', 'A/B Experimentation & Statistical Decision Making'],
    toolsAndTechnologies: ['Jira', 'Figma', 'Mixpanel / Amplitude', 'Notion / Confluence', 'SQL', 'Google Analytics'],
    competencyLevels: {
      beginner: { description: 'Associate PM able to write clear user stories, conduct competitor benchmarks, analyze basic product metrics, and facilitate sprint ceremonies.', expectations: ['Write detailed user stories with acceptance criteria', 'Analyze user funnel drop-offs with analytics tools', 'Prioritize feature backlogs using frameworks like RICE'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Autonomous PM owning core product areas, defining quarterly roadmaps, running A/B experiment roadmaps, and driving cross-functional alignment.', expectations: ['Author comprehensive PRDs with success metrics and edge cases', 'Design and evaluate A/B test experiments', 'Influence cross-functional stakeholders without direct authority'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Senior / Principal PM setting multi-year product vision, managing product portfolios, leading GTM launches, and driving company growth.', expectations: ['Define multi-year company-wide product strategy', 'Lead organizational product transformation and mentor PMs', 'Partner with C-suite leadership on business model evolution'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Product Design Questions: "Design an X for Y" (e.g., Design a Smart Refrigerator for the Elderly)', 'Product Improvement & Root-Cause Triage (e.g., Uber Ride Cancellations spiked 15%)', 'Prioritization Scenarios using RICE Framework', 'A/B Testing Design & Metric Trade-off Decisions', 'Behavioral Leadership & Managing Difficult Stakeholders'],
    sampleQuestions: [
      {
        question: 'Design an alarm clock product tailored specifically for visually impaired individuals.',
        difficulty: 'Intermediate',
        topic: 'Product Design Framework',
        expectedPoints: ['Clarify scope and target user segment persona', 'Identify unique user pain points (buttons difficult to distinguish, volume control, power outages)', 'Brainstorm 3 innovative solutions (haptic tactile feedback, voice-first interaction with natural language, tactile braille display)', 'Prioritize solutions using Impact vs Feasibility matrix', 'Define clear success metrics and launch trade-offs'],
        explanation: 'A structured PM design answer follows the CIRCLES framework: 1. Clarify goals and constraints. 2. Identify user personas and empathy journey. 3. Pinpoint user pain points (e.g. tactile confusion, fear of alarm failure). 4. Brainstorm solutions (voice-controlled AI with wake-word confirmation, tactile vibration wearable pillow puck, high-contrast audio interface). 5. Prioritize based on feasibility and accessibility impact. 6. Define measurable success metrics (adoption rate, wake-up success rate, customer satisfaction).',
        followUp: 'How would you measure success for this product in the first 90 days after launch?'
      }
    ],
    codingPracticeAreas: ['PRD Writing', 'Metric Tree Modeling', 'Prioritization Exercise'],
    practicalProjects: [{ title: 'End-to-End Product Requirement Document (PRD) & Experiment Plan', description: 'Comprehensive PRD for an AI-powered automated interview prep assistant with user research, wireframes, and A/B test rollout plan.', suggestedTech: ['Figma', 'Notion', 'Mixpanel', 'SQL'], keyFeatures: ['Problem statement & personas', 'Feature specs & acceptance criteria', 'Success metrics & launch plan'] }],
    scenarioQuestions: ['Instagram engagement on Stories drops by 8% week-over-week while Feed engagement increases by 5%. How do you investigate whether this is cannibalization or an issue?'],
    behavioralQuestions: ['Tell me about a time you had to say "no" to a high-priority feature request from an executive or major client.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Product Design & Empathy', duration: 'Weeks 1-2', topics: ['Product design frameworks (CIRCLES framework)', 'User research, empathy mapping, and Jobs To Be Done (JTBD)', 'Product design practice: "Design an X for Y"'], milestones: ['Complete 10 product design interview practices', 'Author a product tear-down of your favorite mobile app'] },
      { phase: 'Phase 2: Analytics, Execution & PRDs', duration: 'Weeks 3-4', topics: ['Product metrics: North Star Metric, AARRR pirate metrics, counter-metrics', 'Root-cause analysis frameworks for metric drops', 'Writing exhaustive Product Requirement Documents (PRDs)'], milestones: ['Write a complete PRD with edge cases and metrics', 'Conduct root-cause analysis on simulated business metric drop'] },
      { phase: 'Phase 3: Strategy & PM Mock Interviews', duration: 'Weeks 5-6', topics: ['Product strategy, competitive moats, and pricing models', 'Behavioral leadership and stakeholder management', 'PM mock interviews on CareerCompass AI'], milestones: ['Complete 5 PM mock interview sessions', 'Present end-to-end product pitch to cross-functional panel'] }
    ],
    relatedRoles: ['Business Analyst', 'UI/UX Designer', 'Software Engineer', 'Solutions Architect'],
    transferableSkills: ['Product Strategy', 'Customer Empathy', 'Metric Analysis', 'Cross-Functional Leadership'],
    assessmentCategories: ['Product Design', 'Product Execution & Metrics', 'Product Strategy', 'Behavioral']
  },
  {
    title: 'Business Analyst',
    jobFamily: 'Business and Product',
    overview: 'Bridges business requirements with technology solutions, analyzing organizational processes, gathering detailed requirements, and translating business goals into actionable technical specifications.',
    responsibilities: ['Elicit, analyze, and document functional and non-functional business requirements', 'Map current-state vs future-state business processes using BPMN swimlane diagrams', 'Write detailed user stories, acceptance criteria, and Business Requirement Documents (BRD)', 'Validate technology deliverables against business objectives during User Acceptance Testing (UAT)'],
    requiredSkills: ['Business Requirement Elicitation', 'Process Mapping (BPMN / Visio)', 'BRD / FRD Documentation', 'Agile User Stories & Acceptance Criteria', 'SQL Basics', 'Stakeholder Management'],
    preferredSkills: ['Data Analysis (Excel / Power BI)', 'Jira & Confluence', 'UAT Test Coordination', 'Gap Analysis Methodology'],
    coreFundamentals: ['BABOK (Business Analysis Body of Knowledge) Principles', 'Functional vs Non-Functional Requirements', 'Current-State (As-Is) vs Future-State (To-Be) Process Modeling', 'User Acceptance Testing (UAT) Framework', 'Scope Management & Change Control'],
    toolsAndTechnologies: ['Jira', 'Confluence', 'Lucidchart / MS Visio', 'Excel', 'SQL', 'Power BI'],
    competencyLevels: {
      beginner: { description: 'Able to document user requirements, create basic process flowcharts, write user stories, and support UAT testing sessions.', expectations: ['Write unambiguous user stories with acceptance criteria', 'Document business process workflows using flowcharts', 'Facilitate requirement discovery meetings'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in end-to-end business analysis, BPMN process modeling, gap analysis, managing scope changes, and conducting data validation.', expectations: ['Author comprehensive Business Requirement Documents (BRD)', 'Model complex multi-department business processes in BPMN', 'Lead User Acceptance Testing (UAT) cycles with business users'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Strategic business architecture, enterprise change management, driving digital transformation, and advising C-suite leadership.', expectations: ['Drive enterprise business process re-engineering', 'Define organizational business architecture models', 'Manage high-stakes executive stakeholder alignment'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Functional vs Non-Functional Requirements with Concrete Examples', 'How to Handle Conflicting Requirements from Two Key Stakeholders', 'BPMN Process Modeling & Swimlane Diagrams', 'Requirement Elicitation Techniques (Interviews, Workshops, Document Analysis)', 'Conducting User Acceptance Testing (UAT) & Sign-Off Criteria'],
    sampleQuestions: [
      {
        question: 'Explain the difference between Functional and Non-Functional Requirements (NFRs) and provide three examples of each for an online banking portal.',
        difficulty: 'Beginner',
        topic: 'Business Analysis Fundamentals',
        expectedPoints: ['Functional requirements specify what the system must do (features, workflows)', 'Non-functional requirements specify how well the system must perform (security, performance, usability)', 'Functional examples: Transfer funds between accounts, view transaction history, download monthly statements', 'Non-functional examples: System must process transactions within 1.5 seconds (Performance), 99.99% uptime availability, Multi-Factor Authentication with AES-256 encryption (Security)'],
        explanation: 'Functional requirements define the specific operational behavior, features, and calculations a software system must execute. Non-functional requirements (NFRs) define system quality attributes, operational constraints, and performance benchmarks. For an online banking portal, functional requirements include transferring funds, checking balances, and viewing transaction statements. Non-functional requirements include transaction processing speed (under 1.5s), 99.99% availability, and compliance with banking encryption security standards.',
        followUp: 'How do you handle a situation where a stakeholder insists on a feature that violates regulatory compliance?'
      }
    ],
    codingPracticeAreas: ['BRD Document Writing', 'Process Workflow Modeling', 'SQL Validation Queries'],
    practicalProjects: [{ title: 'Business Process Re-Engineering Specification for Loan Approval', description: 'Complete business analysis package including As-Is and To-Be BPMN process maps, Gap Analysis matrix, BRD, and UAT test plan.', suggestedTech: ['Lucidchart', 'Jira / Confluence', 'Excel', 'SQL'], keyFeatures: ['BPMN swimlane process model', 'Comprehensive BRD document', 'UAT test scripts & traceability matrix'] }],
    scenarioQuestions: ['During User Acceptance Testing (UAT), the business sponsor rejects a major feature, stating that it does not reflect what they intended, despite matching the approved specification. How do you resolve this?'],
    behavioralQuestions: ['Tell me about a time a project was experiencing scope creep. How did you manage stakeholder expectations without damaging the relationship?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Requirements Engineering & Modeling', duration: 'Weeks 1-2', topics: ['Requirement elicitation techniques: Interviews, workshops, surveys', 'Functional vs Non-Functional Requirements documentation', 'Process modeling with BPMN 2.0 and swimlane diagrams'], milestones: ['Create a complete As-Is and To-Be BPMN process map', 'Write 20 comprehensive user stories with acceptance criteria'] },
      { phase: 'Phase 2: BRDs, UAT & Data Validation', duration: 'Weeks 3-4', topics: ['Authoring Business Requirement Documents (BRD) and FRDs', 'User Acceptance Testing (UAT) test planning and sign-off', 'Basic SQL queries for data verification and gap analysis'], milestones: ['Write a production-grade BRD document', 'Execute SQL verification queries on relational dataset'] },
      { phase: 'Phase 3: Stakeholder Negotiation & Mock Interviews', duration: 'Weeks 5-6', topics: ['Stakeholder management, conflict resolution, and change control', 'Business Analyst mock interviews on CareerCompass AI'], milestones: ['Complete 5 Business Analyst mock interview sessions', 'Defend a business case analysis to an interview panel'] }
    ],
    relatedRoles: ['Product Manager', 'Technical Consultant', 'Solutions Architect', 'QA Engineer'],
    transferableSkills: ['Requirement Elicitation', 'Process Mapping (BPMN)', 'Stakeholder Communication', 'Gap Analysis'],
    assessmentCategories: ['Business Analysis Case Study', 'Process Modeling', 'Stakeholder Management', 'Behavioral']
  },
  {
    title: 'Technical Support Engineer',
    jobFamily: 'Business and Product',
    overview: 'Diagnoses, troubleshoots, and resolves complex technical customer issues, software defects, API errors, and infrastructure problems, ensuring high customer satisfaction.',
    responsibilities: ['Investigate and resolve Tier 2/Tier 3 technical customer escalations', 'Analyze application logs, HTTP network traces, and database records to isolate bugs', 'Replicate customer issues locally and file detailed bug reports for engineering teams', 'Author customer-facing knowledge base articles and internal troubleshooting guides'],
    requiredSkills: ['Technical Troubleshooting & Root-Cause Analysis', 'Log Analysis (Splunk / CloudWatch / Linux logs)', 'API Diagnostics (Postman / cURL)', 'SQL & Database Querying', 'Customer Communication', 'Linux OS Basics'],
    preferredSkills: ['Scripting (Python / Bash)', 'Networking Fundamentals (TCP/IP, DNS, SSL/TLS)', 'Ticketing Systems (Zendesk / Jira Service Management)', 'Cloud Basics (AWS/Azure)'],
    coreFundamentals: ['Systematic Troubleshooting Methodology (Divide and Conquer)', 'HTTP Status Codes & REST API Errors (4xx client vs 5xx server)', 'Log Inspection & Error Stack Trace Analysis', 'Customer Empathy & De-Escalation Techniques', 'SLA Management & Ticket Prioritization'],
    toolsAndTechnologies: ['Zendesk / Jira Service Desk', 'Postman', 'Splunk / Datadog', 'Linux CLI', 'SQL', 'Wireshark'],
    competencyLevels: {
      beginner: { description: 'Able to troubleshoot software configuration issues, read application logs, reproduce bugs, and communicate clearly with users.', expectations: ['Diagnose browser and API connectivity issues', 'Query databases to verify customer data state', 'Write clear, empathetic customer ticket responses'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in deep log analysis, network packet tracing, writing automation scripts, and serving as the primary liaison to engineering teams.', expectations: ['Isolate root causes using server logs and stack traces', 'Test and debug customer API integrations with Postman/cURL', 'Author comprehensive internal troubleshooting runbooks'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise customer technical advocacy, complex infrastructure debugging, outage management, and mentoring support teams.', expectations: ['Manage high-severity customer technical escalations and bridge calls', 'Build automated diagnostic scripts to accelerate ticket resolution', 'Influence product engineering roadmaps based on customer bug trends'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Systematic Troubleshooting Methodology for Ambiguous Technical Bugs', 'Diagnosing HTTP 500 Internal Server Error vs 502 Bad Gateway vs 504 Gateway Timeout', 'De-escalating an Irate Enterprise Customer Facing a Production Outage', 'Using SQL and Linux Commands (grep, tail, awk) to Parse Error Logs', 'Explaining Complex Technical Root Causes in Plain Language'],
    sampleQuestions: [
      {
        question: 'An enterprise customer reports that their automated API integration suddenly started returning HTTP 502 Bad Gateway errors. Walk me through your step-by-step diagnostic workflow.',
        difficulty: 'Intermediate',
        topic: 'Technical Troubleshooting',
        expectedPoints: ['Explain that 502 Bad Gateway means a proxy or gateway received an invalid or null response from the upstream backend server', 'Check load balancer / reverse proxy logs (NGINX, CloudFront) to verify error timing and frequency', 'Inspect backend application server health (is service crashing, out of memory, or hanging?)', 'Verify upstream network connectivity, firewall rules, and SSL certificate expiration', 'Communicate immediate status and workaround to the customer'],
        explanation: 'An HTTP 502 Bad Gateway indicates that a reverse proxy or load balancer (e.g. NGINX, ALB) received an invalid response or connection refusal from the upstream application server. Diagnostic steps: 1. Review proxy logs to confirm whether all requests or only specific endpoints fail. 2. Inspect the upstream application server to see if the process crashed, hit an OutOfMemoryError, or stalled due to database connection pool exhaustion. 3. Verify internal networking and security groups. 4. Check whether recent software deployments or certificate rotations coincided with the issue. 5. Provide the customer with clear communication and ETA.',
        followUp: 'How does an HTTP 504 Gateway Timeout differ from an HTTP 502 Bad Gateway?'
      }
    ],
    codingPracticeAreas: ['Bash Log Parsing', 'SQL Querying', 'cURL & API Diagnostics'],
    practicalProjects: [{ title: 'Automated Log Triage & Customer Support Diagnostic Suite', description: 'Python utility that automatically parses server error logs, extracts stack traces, queries customer status in SQL, and drafts initial triage summaries.', suggestedTech: ['Python', 'PostgreSQL', 'Postman', 'Bash'], keyFeatures: ['Automated log parsing', 'SQL health check automation', 'Structured incident report output'] }],
    scenarioQuestions: ['An angry customer posts on social media that your platform has been down for 2 hours and their business is losing thousands of dollars. As the on-duty support engineer, how do you respond?'],
    behavioralQuestions: ['Tell me about a time you investigated a customer problem for days without finding an immediate answer. How did you persist and manage customer expectations?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Troubleshooting Methodology & Web Basics', duration: 'Weeks 1-2', topics: ['Systematic diagnostic methodologies (Divide & Conquer, OSI layer traversal)', 'HTTP status codes, headers, cookies, and REST API troubleshooting', 'Customer communication, empathy, and de-escalation techniques'], milestones: ['Diagnose 20 simulated API and web connectivity issues', 'Write 5 empathetic customer escalation responses'] },
      { phase: 'Phase 2: Log Analysis & Database Diagnostics', duration: 'Weeks 3-4', topics: ['Linux log parsing tools: grep, awk, sed, tail -f, journalctl', 'Database inspection with SQL queries to verify customer data', 'Using Postman and cURL to isolate API authentication and payload bugs'], milestones: ['Isolate root cause from a 10,000-line production log file', 'Write SQL queries to audit corrupted user state'] },
      { phase: 'Phase 3: Scenario Interviews & Customer Case Studies', duration: 'Weeks 5-6', topics: ['Enterprise escalation management and incident bridges', 'Technical Support Engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 support engineer mock interview sessions', 'Successfully triage live simulated technical escalation'] }
    ],
    relatedRoles: ['System Administrator', 'QA Engineer', 'Technical Consultant', 'DevOps Engineer'],
    transferableSkills: ['Root-Cause Troubleshooting', 'Log Analysis', 'Customer Communication', 'API Diagnostics'],
    assessmentCategories: ['Technical Troubleshooting', 'Customer Communication', 'Problem Solving', 'Behavioral']
  },
  {
    title: 'Technical Consultant',
    jobFamily: 'Business and Product',
    overview: 'Advises enterprise clients on technology strategy, software architecture, cloud adoption, and system integration, tailoring complex technical solutions to business objectives.',
    responsibilities: ['Analyze client business requirements and architect tailored technology solutions', 'Lead technical discovery workshops, feasibility studies, and proof-of-concept (PoC) builds', 'Guide clients on cloud migration, enterprise software integration, and digital transformation', 'Bridge communication between client business executives and technical delivery teams'],
    requiredSkills: ['Solution Architecture & System Integration', 'Client Communication & Presentation', 'Enterprise Software (Cloud, ERP, CRM, APIs)', 'Business Case & ROI Modeling', 'Project Delivery & Agile', 'SQL Basics'],
    preferredSkills: ['Cloud Certifications (AWS / Azure Solutions Architect)', 'Enterprise Integration (MuleSoft / Kafka)', 'Technical Proposal Writing (RFP / RFI)', 'Change Management'],
    coreFundamentals: ['Consultative Discovery & Problem Structuring', 'Enterprise Integration Architecture (APIs, Webhooks, ESBs, ETL)', 'Total Cost of Ownership (TCO) & ROI Calculation', 'Stakeholder Expectation Management', 'Risk Assessment & Mitigation Planning'],
    toolsAndTechnologies: ['Lucidchart / Visio', 'Postman', 'PowerPoint / Keynote', 'Jira', 'SQL', 'AWS / Azure Console'],
    competencyLevels: {
      beginner: { description: 'Able to participate in client workshops, gather technical requirements, build simple proofs of concept, and write technical documentation.', expectations: ['Document client technical requirements accurately', 'Build proof-of-concept integrations using APIs', 'Present technical concepts clearly to client teams'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in leading client technical discovery, designing end-to-end integration architectures, authoring RFP responses, and managing delivery risks.', expectations: ['Design enterprise system integrations and data flows', 'Lead technical client workshops and presentations', 'Calculate business ROI and Total Cost of Ownership (TCO)'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Executive advisory, multi-million dollar digital transformation architecture, managing C-suite client relationships, and thought leadership.', expectations: ['Advise C-level executives (CIO, CTO) on technology roadmaps', 'Architect complex enterprise modernization programs', 'Lead consulting practice expansion and mentor consultants'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['How to Architect an Enterprise Cloud Migration for a Legacy On-Premises Client', 'MuleSoft / API Gateway Integration vs Point-to-Point Architecture', 'Handling Client Resistance to Technical Recommendations', 'Calculating Total Cost of Ownership (TCO) for Cloud Migration', 'Structuring a Consultative Discovery Workshop with Stakeholders'],
    sampleQuestions: [
      {
        question: 'A large retail client wants to replace their 20-year-old on-premises monolithic inventory system with a modern cloud architecture. How do you structure your technical assessment and migration strategy?',
        difficulty: 'Intermediate',
        topic: 'Technology Consulting',
        expectedPoints: ['Conduct technical discovery: Audit existing dependencies, data volumes, integration points, and team skills', 'Evaluate migration strategy using 6 R framework (Rehost, Replatform, Refactor, Repurchase, Retire, Retain)', 'Recommend phased strangler-fig pattern rather than risky "big bang" cutover', 'Establish dual-running period with data synchronization and fallback rollback plans', 'Align executive sponsors on TCO, business value milestones, and change management'],
        explanation: 'A structured technical consulting response begins with discovery: auditing legacy dependencies, transaction volumes, and business risks. I evaluate the 6 R migration strategies, recommending a Strangler Fig pattern where new microservices gradually intercept traffic from the legacy monolith. We establish automated data replication to ensure data consistency between systems during transition. Finally, we establish phased business milestones, cloud security controls, and training programs to ensure operational readiness.',
        followUp: 'How do you convince a risk-averse client CFO who is concerned about cloud migration cost overruns?'
      }
    ],
    codingPracticeAreas: ['Architecture Diagrams', 'Technical Proposal Writing', 'ROI Calculation Models'],
    practicalProjects: [{ title: 'Enterprise Cloud Migration & Integration Strategy Package', description: 'Comprehensive client consulting package including current-state architecture audit, Strangler Fig migration roadmap, TCO analysis, and API gateway design.', suggestedTech: ['Lucidchart', 'PowerPoint', 'Excel', 'AWS Architecture Icons'], keyFeatures: ['Strangler Fig migration roadmap', 'TCO 5-year financial model', 'Risk mitigation matrix'] }],
    scenarioQuestions: ['A client insists on choosing an outdated, proprietary software vendor because of an existing executive relationship, despite it being technically unsuitable and twice as expensive. How do you advise them objectively?'],
    behavioralQuestions: ['Tell me about a consulting project where a client scope dramatically changed halfway through execution. How did you manage the contract and timeline?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Consultative Discovery & Architecture', duration: 'Weeks 1-2', topics: ['Consultative problem-solving frameworks and stakeholder discovery', 'Enterprise integration patterns: REST APIs, Message Brokers, and ESBs', 'Cloud migration frameworks: The 6 R model (Rehost, Refactor, etc.)'], milestones: ['Create an enterprise system architecture diagram in Lucidchart', 'Calculate a 5-year cloud migration TCO financial model'] },
      { phase: 'Phase 2: Proposals, Strategy & Client Delivery', duration: 'Weeks 3-4', topics: ['Authoring Request for Proposal (RFP) responses and Statements of Work (SOW)', 'Technical risk assessment and change management strategies', 'Executive presentation and technical storytelling techniques'], milestones: ['Write a comprehensive technical proposal response for a client case study', 'Deliver a 10-minute executive presentation to peers'] },
      { phase: 'Phase 3: Case Studies & Mock Interviews', duration: 'Weeks 5-6', topics: ['Technical consulting case interviews and client scenario handling', 'Technical consultant mock interviews on CareerCompass AI'], milestones: ['Complete 5 consultant mock interview sessions', 'Defend technical architecture recommendations against panel objections'] }
    ],
    relatedRoles: ['Solutions Architect', 'Product Manager', 'Business Analyst', 'Software Engineer'],
    transferableSkills: ['Consultative Architecture', 'Executive Presentation', 'Technology Strategy', 'Client Relationship Management'],
    assessmentCategories: ['Technical Architecture', 'Consulting Case Study', 'Stakeholder Management', 'Behavioral']
  },
  {
    title: 'Solutions Architect',
    jobFamily: 'Business and Product',
    overview: 'Designs comprehensive, scalable, and secure end-to-end technology solutions that align enterprise business requirements with cloud architectures, software systems, and data platforms.',
    responsibilities: ['Design enterprise-wide cloud and software architectures ensuring scalability, security, and resilience', 'Lead technical pre-sales engagements, customer architecture reviews, and proof-of-concept solutions', 'Define technical standards, reference architectures, and technology selection guidelines', 'Ensure architectural alignment with industry security, compliance, and disaster recovery standards'],
    requiredSkills: ['Cloud Architecture (AWS / Azure / GCP)', 'System Design & Distributed Systems', 'Enterprise Security & Compliance', 'Microservices & API Strategy', 'Database Architectures (SQL & NoSQL)', 'Executive Technical Communication'],
    preferredSkills: ['AWS Certified Solutions Architect Professional', 'TOGAF / Architecture Frameworks', 'Container Orchestration (Kubernetes)', 'Cost Optimization (FinOps)', 'Event-Driven Architectures (Kafka)'],
    coreFundamentals: ['AWS Well-Architected Framework (6 Pillars)', 'Scalability (Horizontal vs Vertical, Sharding, Caching)', 'Availability & Resilience (RPO, RTO, Multi-Region Active-Active)', 'Enterprise Security & Zero Trust Architecture', 'Trade-off Analysis (CAP Theorem, Cost vs Performance)'],
    toolsAndTechnologies: ['AWS / Azure Console', 'Lucidchart / Draw.io', 'Kubernetes', 'Terraform', 'Kafka', 'PostgreSQL / DynamoDB'],
    competencyLevels: {
      beginner: { description: 'Able to design multi-tier cloud applications, select appropriate cloud primitives, and communicate technical trade-offs to developers.', expectations: ['Design secure multi-tier cloud architectures across AZs', 'Select appropriate database engines based on query patterns', 'Document architectures using clear C4 / UML diagrams'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in designing distributed microservice platforms, event-driven architectures, disaster recovery plans, and pre-sales architecture reviews.', expectations: ['Architect event-driven systems handling high-throughput workloads', 'Design cross-region disaster recovery architectures with strict RTO/RPO', 'Lead technical deep-dive sessions with enterprise clients'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise-scale digital transformation, global multi-region active-active systems, organizational technology governance, and C-suite advisory.', expectations: ['Architect global platforms supporting tens of millions of users', 'Define enterprise technology governance and reference architectures', 'Serve as trusted technical advisor to Chief Technology Officers'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['AWS Well-Architected Framework 6 Pillars (Operational Excellence, Security, Reliability, Performance, Cost, Sustainability)', 'Designing Multi-Region Active-Active Architectures with Low Latency and Consistency', 'CAP Theorem & Database Selection (DynamoDB vs Aurora vs Cassandra vs Elasticsearch)', 'Designing Disconnected / Hybrid Cloud Deployments with Direct Connect / ExpressRoute', 'API Gateway, Service Mesh & Edge Caching Integration'],
    sampleQuestions: [
      {
        question: 'Design a highly available, globally distributed e-commerce checkout and inventory architecture on AWS that guarantees zero overselling during flash sales.',
        difficulty: 'Advanced',
        topic: 'Enterprise Cloud Architecture',
        expectedPoints: ['Route 53 latency-based routing with CloudFront CDN edge caching for static assets', 'Application Load Balancer across multi-AZ EKS cluster running containerized checkout microservices', 'Distributed inventory reservation with Redis cluster using atomic DECR and Lua scripts or DynamoDB conditional writes', 'Amazon Aurora Global Database with write forwarding or primary-region master for strictly consistent transactions', 'Event streaming via Kafka / SQS for asynchronous payment processing and order fulfillment'],
        explanation: 'The architecture uses Route 53 with latency-based routing feeding CloudFront CDN edge locations. The checkout services run on AWS EKS across multiple availability zones. To prevent overselling during flash sales, inventory is managed in a Redis cluster utilizing atomic Lua scripts, backed by Amazon Aurora PostgreSQL with pessimistic row-level locking or DynamoDB transactions with conditional writes. Successful reservations publish an event to Amazon SQS / Kafka to process payment asynchronously, returning immediate confirmation to the customer while protecting downstream databases.',
        followUp: 'How do you handle cross-region replication lag if a customer checks out in Europe while inventory is decremented in North America?'
      }
    ],
    codingPracticeAreas: ['Cloud Architecture Diagramming', 'System Design Whiteboarding', 'Cost Estimation Modeling'],
    practicalProjects: [{ title: 'Global Multi-Region SaaS Reference Architecture', description: 'Complete enterprise reference architecture for multi-tenant SaaS application with Route 53 failover, EKS clusters, and Aurora Global Database.', suggestedTech: ['AWS', 'Terraform', 'Kubernetes', 'Aurora PostgreSQL', 'Route 53'], keyFeatures: ['Multi-region active-active routing', 'Tenant data isolation strategies', 'Automated failover RTO < 60 seconds'] }],
    scenarioQuestions: ['An enterprise client requires a Recovery Time Objective (RTO) of under 2 minutes and a Recovery Point Objective (RPO) of zero for their transactional database across 2,000 miles. What architecture do you propose and what physics/network limitations do you explain?'],
    behavioralQuestions: ['Describe a time you had to mediate an intense architectural disagreement between two principal engineers with opposing technical philosophies.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Cloud Architecture Primitives', duration: 'Weeks 1-2', topics: ['AWS Well-Architected Framework and 6 core pillars', 'Compute, networking, storage, and database selection criteria', 'Architectural diagramming standards (C4 model, AWS icons)'], milestones: ['Design 5 multi-tier cloud architectures in Lucidchart', 'Pass AWS Solutions Architect Professional practice exam'] },
      { phase: 'Phase 2: Distributed Systems & Resilience', duration: 'Weeks 3-4', topics: ['CAP theorem, PACELC theorem, and distributed consistency models', 'Disaster recovery: Backup/Restore, Pilot Light, Warm Standby, Multi-Region Active-Active', 'Microservice resilience: Circuit Breakers, Bulkheads, Dead Letter Queues'], milestones: ['Design disaster recovery plan with defined RTO/RPO metrics', 'Calculate 3-year cloud infrastructure cost estimate'] },
      { phase: 'Phase 3: Enterprise Architecture & Mock Interviews', duration: 'Weeks 5-6', topics: ['Enterprise system design (Streaming Media, Global Payment Gateway, Ad Exchange)', 'Solutions Architect mock interviews on CareerCompass AI'], milestones: ['Complete 5 Solutions Architect mock interview sessions', 'Defend complex architecture against panel of cross-examining engineers'] }
    ],
    relatedRoles: ['Technical Consultant', 'Cloud Engineer', 'Software Engineer', 'DevOps Engineer'],
    transferableSkills: ['Enterprise Cloud Architecture', 'System Design & Trade-Offs', 'Technical Leadership', 'Executive Communication'],
    assessmentCategories: ['Technical Architecture', 'System Design', 'Trade-off Analysis', 'Behavioral']
  },
  {
    title: 'UI/UX Designer',
    jobFamily: 'Business and Product',
    overview: 'Crafts intuitive, accessible, and visually compelling digital experiences, user journeys, wireframes, prototypes, and scalable design systems for web and mobile products.',
    responsibilities: ['Conduct user research, usability testing, and synthesize user journey maps', 'Design low-fidelity wireframes, high-fidelity mockups, and interactive prototypes in Figma', 'Build and maintain accessible design systems (components, color tokens, typography)', 'Collaborate closely with frontend engineers to ensure design fidelity and responsive implementation'],
    requiredSkills: ['Figma / FigJam', 'UI Design (Typography, Color Theory, Layout, Hierarchy)', 'UX Research (User Testing, Personas, Journey Maps)', 'Design Systems & Component Libraries', 'Wireframing & Prototyping', 'Web Accessibility (WCAG 2.1)'],
    preferredSkills: ['Design Tokens & Auto-Layout in Figma', 'Micro-Interactions & Animation (Lottie)', 'HTML/CSS Understanding', 'Quantitative Analytics (Hotjar / Mixpanel)'],
    coreFundamentals: ['User-Centered Design (UCD) Process', 'Design Thinking Methodology (Empathize, Define, Ideate, Prototype, Test)', 'Visual Hierarchy, Typography & Spatial Grids', 'Gestalt Principles of Perception', 'Web Content Accessibility Guidelines (WCAG AA Compliance)'],
    toolsAndTechnologies: ['Figma', 'FigJam', 'Miro', 'LottieFiles', 'Hotjar', 'Chrome DevTools'],
    competencyLevels: {
      beginner: { description: 'Able to create clean UI layouts in Figma, build wireframes from requirements, use auto-layout, and understand visual hierarchy.', expectations: ['Design responsive screens using Figma auto-layout', 'Create interactive prototypes with transitions', 'Apply typography scales and WCAG accessible color contrasts'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in end-to-end UX research, building scalable design systems with variables and components, conducting usability testing, and developer handoff.', expectations: ['Build comprehensive Figma design systems with components and variants', 'Plan and execute moderated user testing sessions', 'Specify precise developer handoff redlines and interaction tokens'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of design strategy, design leadership, organizational design systems, UX metrics (SUS, Task Success), and shaping product vision.', expectations: ['Establish enterprise design systems across web and mobile platforms', 'Measure UX improvements using System Usability Scale (SUS) metrics', 'Lead design critiques and mentor product designers'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Portfolio Walkthrough & Deep-Dive into Case Study Process', 'How You Balance Aesthetic Desires with Technical Feasibility & Engineering Constraints', 'Designing for Accessibility (WCAG AA Contrast, Keyboard Navigation, Screen Readers)', 'Design System Architecture (Tokens, Atomic Design, Component Variants)', 'App Critiques: Evaluating Existing Popular Apps (e.g., Spotify, Airbnb, DoorDash) on UX Principles'],
    sampleQuestions: [
      {
        question: 'Walk me through how you design an accessible component library in Figma ensuring compliance with WCAG 2.1 AA standards.',
        difficulty: 'Intermediate',
        topic: 'Design Systems & Accessibility',
        expectedPoints: ['Enforce color contrast ratios (4.5:1 for normal text, 3:1 for large text and UI components)', 'Never rely on color alone to indicate state (use icons, labels, underlines)', 'Design clear focus states for keyboard navigation and screen readers', 'Structure component tokens (Semantic colors, typography scales, spacing units)', 'Document accessibility specifications for developer handoff'],
        explanation: 'Designing an accessible Figma component library begins with establishing design tokens with verified WCAG 2.1 AA compliance. Text contrast ratios must meet 4.5:1 against backgrounds, verified via plugins like Stark. Crucially, interactive states (errors, success, active) must never rely on color alone; they must incorporate iconography, helper text, and borders. Components must include explicit focus-ring variants for keyboard users and touch targets of at least 44x44 points for mobile accessibility.',
        followUp: 'How do you conduct usability testing with users with disabilities?'
      }
    ],
    codingPracticeAreas: ['Portfolio Presentation', 'Figma Wireframing Exercise', 'Design System Architecture'],
    practicalProjects: [{ title: 'Comprehensive Enterprise SaaS Design System & Web App UI', description: 'End-to-end Figma design system containing 60+ responsive components, color tokens, dark mode variants, and a full dashboard user flow.', suggestedTech: ['Figma', 'FigJam', 'Auto-Layout 5.0', 'Design Tokens'], keyFeatures: ['100% Auto-layout component library', 'Interactive prototype', 'WCAG AA verified contrast'] }],
    scenarioQuestions: ['A checkout screen redesign shows a 10% increase in cart abandonment during user testing. How do you isolate the UX friction points and iterate?'],
    behavioralQuestions: ['Tell me about a time an engineer told you that your proposed design interaction was too complex or technically impossible to build within the sprint. How did you handle it?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Visual Design & Figma Craft', duration: 'Weeks 1-2', topics: ['Typography scales, color theory, grid systems, and visual hierarchy', 'Figma advanced features: Auto-Layout, Component Variants, and Variables', 'Web Accessibility (WCAG 2.1 AA) guidelines and contrast testing'], milestones: ['Build a 20-component responsive UI library in Figma', 'Audit and fix contrast accessibility on a sample design'] },
      { phase: 'Phase 2: UX Research & Prototyping', duration: 'Weeks 3-4', topics: ['User research methods: Interviews, surveys, and usability testing', 'Information architecture, user flow mapping, and wireframing', 'Interactive high-fidelity prototyping and micro-interactions'], milestones: ['Conduct 3 usability testing sessions on interactive prototype', 'Create a comprehensive user journey map and empathy persona'] },
      { phase: 'Phase 3: Portfolio Defense & Mock Interviews', duration: 'Weeks 5-6', topics: ['Structuring engaging design case studies (Problem, Process, Outcome)', 'Whiteboard design challenges (App Design under 45 mins)', 'UI/UX Designer mock interviews on CareerCompass AI'], milestones: ['Complete 5 UI/UX mock interview sessions', 'Prepare two polished case studies for portfolio defense'] }
    ],
    relatedRoles: ['Product Manager', 'Frontend Developer', 'Web Developer', 'Software Engineer'],
    transferableSkills: ['User Empathy & Research', 'Visual Design & Typography', 'Design System Architecture', 'Interactive Prototyping'],
    assessmentCategories: ['Portfolio Walkthrough', 'Whiteboard Design Challenge', 'App Critique', 'Behavioral']
  },
  {
    title: 'QA / Automation Engineer',
    slug: 'qa-automation-engineer',
    jobFamily: 'Testing and Specialized Engineering',
    overview: 'Designs, builds, and maintains automated test suites, CI/CD test pipelines, and comprehensive quality assurance strategies across web, mobile, and API systems.',
    responsibilities: [
      'Architect robust automated test frameworks using Selenium, Cypress, Playwright, or Appium',
      'Design comprehensive test plans, test cases, and bug reports with reproducible steps',
      'Integrate automated testing into CI/CD pipelines (GitHub Actions, Jenkins)',
      'Perform automated REST API testing using Postman, RestAssured, or Python Requests'
    ],
    requiredSkills: ['Test Automation (Selenium / Playwright / Cypress)', 'Java or Python or JavaScript', 'API Testing (Postman / RestAssured)', 'SQL Basics', 'Git', 'CI/CD Basics'],
    preferredSkills: ['Performance Testing (JMeter / k6)', 'Docker', 'Mobile Automation (Appium)', 'BDD / Cucumber', 'Linux Basics'],
    coreFundamentals: ['Software Testing Life Cycle (STLC)', 'Test Design Techniques (Boundary Value, Equivalence Partitioning)', 'Page Object Model (POM) Design Pattern', 'HTTP Status Codes & REST API Testing', 'Defect Life Cycle & Root Cause Analysis'],
    toolsAndTechnologies: ['Selenium WebDriver', 'Playwright', 'Postman', 'RestAssured', 'JUnit / TestNG', 'Git', 'Jenkins', 'Jira'],
    competencyLevels: {
      beginner: {
        description: 'Command of basic testing principles, writing clear bug reports, writing simple Selenium/Playwright scripts, and manual API verification with Postman.',
        expectations: ['Explain difference between Black Box vs White Box testing', 'Write Selenium test script for login flow using explicit waits', 'Validate REST API response codes and JSON bodies with Postman', 'Execute regression test runs and log reproducible bugs'],
        targetYOE: '0-2 YOE'
      },
      intermediate: {
        description: 'Proficiency in building Page Object Model (POM) frameworks from scratch, data-driven testing, integrating tests with CI/CD, and cross-browser grid execution.',
        expectations: ['Build modular test automation framework with POM design pattern', 'Implement data-driven testing with TestNG / pytest and external datasets', 'Integrate test execution into CI/CD pipeline with HTML reporting'],
        targetYOE: '2-5 YOE'
      },
      advanced: {
        description: 'Test architecture leadership, non-functional performance testing at scale, automated visual regression, and enterprise quality governance.',
        expectations: ['Architect distributed parallel test execution grids across cloud devices', 'Execute load testing and bottleneck analysis using JMeter / k6', 'Lead quality engineering best practices and shift-left testing strategy'],
        targetYOE: '5+ YOE'
      }
    },
    commonInterviewTopics: ['Test Design Techniques (Boundary Value Analysis & Equivalence Partitioning)', 'Page Object Model (POM) and Framework Architecture', 'Implicit vs Explicit vs Fluent Waits in Selenium / Playwright', 'REST API Testing: Status Codes (200, 201, 400, 401, 404, 500)', 'Defect Life Cycle & Prioritization'],
    sampleQuestions: [
      {
        question: 'Explain Boundary Value Analysis and Equivalence Partitioning with an example of an input field accepting age between 18 and 60.',
        difficulty: 'Beginner',
        topic: 'Test Design Techniques',
        expectedPoints: ['Equivalence Partitioning divides input into valid (18-60) and invalid (<18, >60) partitions', 'Boundary Value Analysis tests edges where errors most frequently occur: 17, 18, 19, 59, 60, 61', 'Reduces total test cases while maintaining high defect detection coverage'],
        explanation: 'Equivalence Partitioning groups inputs into sets expected to be handled similarly. Boundary Value Analysis focuses on boundary conditions (min, min+1, max, max-1, min-1, max+1) because historical defect analysis shows errors cluster at threshold boundaries.',
        followUp: 'What are robustness boundary values and when should they be tested?'
      },
      {
        question: 'What is the Page Object Model (POM) pattern in test automation, and why is it preferred over procedural test scripts?',
        difficulty: 'Easy',
        topic: 'Automation Framework Architecture',
        expectedPoints: ['Separates web page locators/actions from test verification assertions', 'Reduces code duplication across test cases', 'If UI changes, locators are updated in one central page class rather than 50 separate test files', 'Improves test readability and maintainability'],
        explanation: 'Page Object Model creates an object repository for web UI elements. Each web page has an associated Page Class that encapsulates elements and interactions. Tests interact with page objects rather than manipulating DOM elements directly, drastically reducing test maintenance costs.',
        followUp: 'How do you handle dynamic element locators whose IDs change on every page reload?'
      }
    ],
    codingPracticeAreas: ['String Manipulation for Test Verification', 'Basic Array Search', 'JSON Parsing in Java/Python', 'CSS/XPath Selector Formulation'],
    practicalProjects: [{ title: 'Full-Stack E-Commerce Test Automation Suite', description: 'Modular Page Object Model framework testing critical user journeys (catalog, cart, checkout) with Playwright, TestNG, and CI/CD GitHub Actions reporting.', suggestedTech: ['Playwright', 'Java/TypeScript', 'TestNG', 'GitHub Actions', 'Allure Reporting'], keyFeatures: ['Parallel cross-browser tests', 'Automated screenshot capture on failure', 'CI/CD integration'] }],
    scenarioQuestions: ['How would you handle a flaky test that randomly fails in CI/CD 10% of the time despite passing locally?'],
    behavioralQuestions: ['Describe a time a developer pushed back on a bug you reported as "Not a Bug / Works on My Machine". How did you resolve it collaboratively?'],
    preparationRoadmap: [
      { phase: 'Phase 1: QA Foundations & Test Design', duration: 'Weeks 1-2', topics: ['Software Testing Life Cycle (STLC) and defect life cycle', 'Test design techniques: BVA, Equivalence Partitioning, Decision Tables', 'Manual API testing with Postman and HTTP status codes'], milestones: ['Write a 25-case test suite for an e-commerce checkout', 'Automate 10 API verification checks in Postman'] },
      { phase: 'Phase 2: Selenium / Playwright Automation', duration: 'Weeks 3-4', topics: ['Locators (CSS, XPath), synchronization, and explicit waits', 'Page Object Model framework architecture', 'TestNG / JUnit assertions and test reporting'], milestones: ['Build a POM test framework from scratch', 'Automate end-to-end shopping cart flow'] },
      { phase: 'Phase 3: CI/CD & Mock Interviews', duration: 'Weeks 5-6', topics: ['Integrating test execution with GitHub Actions / Jenkins', 'QA / Automation Engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 QA mock interview sessions', 'Present automated test execution pipeline'] }
    ],
    relatedRoles: ['QA Engineer', 'Automation Test Engineer', 'Software Engineer', 'DevOps Engineer'],
    transferableSkills: ['Automated Testing', 'Test Framework Architecture', 'API Verification', 'Defect Analysis'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Framework Architecture', 'Behavioral']
  }
];

module.exports = specializedAndBusinessRoles;
