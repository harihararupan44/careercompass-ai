/**
 * CareerCompass AI - Mock Interview & Intelligent Question Engine
 * Version: 2.1.0-adaptive-diversity
 *
 * Provides:
 * 1. Comprehensive Question Bank across roles (Java, Frontend, Full Stack, Python, DevOps, Embedded, DSA, HR, etc.)
 * 2. Distinct Difficulty Levels (Beginner [Default / Fresher-Friendly], Intermediate, Advanced, Adaptive)
 * 3. Session History & Semantic Duplicate Avoidance across successive sessions
 * 4. Interview Length Handling (5, 10, 15, 20)
 * 5. Candidate Resume & Profile Tailoring
 * 6. Objective Answer Evaluation with Score / 10, Positive Points, Missing Concepts, and Model Answers
 * 7. Adaptive Difficulty Adjustment during active interviews
 */

// Normalized similarity helpers for semantic deduplication
function tokenizeAndNormalize(text) {
  if (!text || typeof text !== 'string') return [];
  const stopwords = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
    'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'were', 'will',
    'with', 'how', 'what', 'why', 'when', 'where', 'which', 'who', 'explain', 'describe',
    'discuss', 'can', 'you', 'would', 'could', 'should', 'difference', 'between'
  ]);

  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, ' ')
    .split(/\s+/)
    .filter(token => token.length > 1 && !stopwords.has(token));
}

function calculateJaccardSimilarity(textA, textB) {
  const tokensA = new Set(tokenizeAndNormalize(textA));
  const tokensB = new Set(tokenizeAndNormalize(textB));

  if (tokensA.size === 0 || tokensB.size === 0) return 0;

  let intersectionCount = 0;
  for (const token of tokensA) {
    if (tokensB.has(token)) intersectionCount++;
  }

  const unionCount = new Set([...tokensA, ...tokensB]).size;
  return unionCount === 0 ? 0 : intersectionCount / unionCount;
}

function isSemanticDuplicate(newQuestionText, previousQuestionList, threshold = 0.50) {
  if (!previousQuestionList || previousQuestionList.length === 0) return false;
  const newNorm = newQuestionText.trim().toLowerCase();

  for (const prev of previousQuestionList) {
    if (!prev) continue;
    const prevNorm = prev.trim().toLowerCase();

    // Exact or near-exact match
    if (newNorm === prevNorm || prevNorm.includes(newNorm) || newNorm.includes(prevNorm)) {
      return true;
    }

    // Token set overlap similarity
    const sim = calculateJaccardSimilarity(newQuestionText, prev);
    if (sim >= threshold) {
      return true;
    }
  }

  return false;
}

/**
 * Categorized Question Bank
 * Abundant questions per domain & difficulty level
 */
const QUESTION_BANK = {
  // 1. JAVA DEVELOPER
  java: {
    Beginner: [
      {
        question: 'What is the difference between JDK, JRE, and JVM in Java?',
        category: 'Java Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Bytecode Execution', 'Compilation vs Interpretation', 'Platform Independence'],
        hint: 'Think about who compiles code, who provides libraries, and what executes bytecode on the OS.',
        modelAnswer: 'JDK is the full SDK containing development tools and JRE. JRE provides libraries and JVM needed to run compiled Java programs. JVM executes bytecode and manages memory.'
      },
      {
        question: 'Explain the difference between == and the .equals() method for String comparison in Java.',
        category: 'Java Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Reference Equality', 'Value Equality', 'String Constant Pool'],
        hint: 'One compares memory addresses while the other compares character contents.',
        modelAnswer: 'In Java, == compares object references to see if both point to the same memory location. The .equals() method in String is overridden to compare the actual character sequence values.'
      },
      {
        question: 'What are the four pillars of Object-Oriented Programming (OOP) in Java?',
        category: 'OOP Concepts',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
        hint: 'Remember A-PIE: Abstraction, Polymorphism, Inheritance, Encapsulation.',
        modelAnswer: 'The four pillars are Encapsulation (bundling data and methods), Inheritance (code reuse via extends), Polymorphism (overloading and overriding), and Abstraction (hiding implementation details using interfaces or abstract classes).'
      },
      {
        question: 'What is the difference between ArrayList and LinkedList in Java?',
        category: 'Collections Framework',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Dynamic Array', 'Doubly Linked List', 'Random Access O(1)', 'Insertion/Deletion Complexity'],
        hint: 'Consider how elements are stored in contiguous memory vs nodes with pointers.',
        modelAnswer: 'ArrayList is backed by a dynamic array offering O(1) random index access. LinkedList is a doubly-linked list with O(1) pointer insertions but O(n) traversal for index lookups.'
      },
      {
        question: 'What causes a NullPointerException in Java and how do you prevent it?',
        category: 'Exception Handling',
        type: 'debugging',
        difficulty: 'Beginner',
        expectedTopics: ['Uninitialized References', 'Optional<T>', 'Null Checks', 'Objects.requireNonNull'],
        hint: 'Occurs when accessing methods or fields on an object reference that points to null.',
        modelAnswer: 'NullPointerException occurs when attempting to invoke methods or access fields on a null reference. Prevent it with null-checks, Java 8 Optional, and Objects.requireNonNull().'
      },
      {
        question: 'Explain method overloading versus method overriding in Java.',
        category: 'OOP Concepts',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Compile-time Polymorphism', 'Runtime Polymorphism', '@Override Annotation'],
        hint: 'One occurs in the same class with different arguments; the other occurs in a subclass with the same signature.',
        modelAnswer: 'Overloading happens in the same class when methods share a name but differ in parameters (compile-time). Overriding happens when a subclass provides its own implementation of an inherited method (runtime).'
      },
      {
        question: 'What is the role of the final keyword in Java when applied to variables, methods, and classes?',
        category: 'Java Fundamentals',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Constants', 'Preventing Overriding', 'Preventing Inheritance', 'Immutability'],
        hint: 'Final means immutable variable, un-overridable method, and un-extendable class.',
        modelAnswer: 'A final variable cannot be reassigned once set. A final method cannot be overridden by subclasses. A final class cannot be extended.'
      },
      {
        question: 'How does the try-with-resources statement work in Java and why is it preferred over a traditional finally block?',
        category: 'Exception Handling',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['AutoCloseable Interface', 'Resource Leaks', 'Clean Code'],
        hint: 'It automatically closes streams, files, and DB connections when the block exits.',
        modelAnswer: 'Try-with-resources automatically closes any resource implementing AutoCloseable at block completion, eliminating manual finally blocks and preventing resource leaks.'
      },
      {
        question: 'What is the difference between an abstract class and an interface in modern Java?',
        category: 'OOP Concepts',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Multiple Inheritance', 'Default Methods', 'State & Constructors'],
        hint: 'Classes can implement multiple interfaces but extend only one abstract class.',
        modelAnswer: 'An abstract class can hold instance state and constructors, and classes can only extend one. Interfaces define contracts, support multiple inheritance, and can contain default and static methods since Java 8.'
      },
      {
        question: 'What is the Java String Constant Pool and why are String objects immutable in Java?',
        category: 'Java Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Memory Efficiency', 'Security', 'Thread Safety', 'String Interning'],
        hint: 'Strings are cached in a special heap pool; if mutable, one reference changing could corrupt others.',
        modelAnswer: 'The String Constant Pool caches string literals in heap memory to save space. Immutability guarantees thread safety, security in network/DB connections, and stable hash codes in collections like HashMap.'
      },
      {
        question: 'What is the difference between Checked and Unchecked exceptions in Java?',
        category: 'Exception Handling',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Compile-time Checking', 'RuntimeException', 'IOException vs NullPointerException'],
        hint: 'Checked exceptions must be declared in throws or caught; unchecked exceptions extend RuntimeException.',
        modelAnswer: 'Checked exceptions (e.g. IOException, SQLException) are checked at compile time and must be handled with try-catch or throws. Unchecked exceptions extend RuntimeException (e.g. NullPointerException) and indicate programming errors.'
      },
      {
        question: 'What is the purpose of the static keyword in Java for variables and methods?',
        category: 'Java Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Class Level Memory', 'No Instance Required', 'Class Load Lifecycle'],
        hint: 'Static members belong to the class itself rather than any specific object instance.',
        modelAnswer: 'The static keyword marks members as belonging to the class rather than individual instances. Static variables share one memory location across all objects, and static methods can be called without creating an instance.'
      }
    ],
    Intermediate: [
      {
        question: 'How does the Java HashMap work internally, including handling hash collisions and Java 8 treeification?',
        category: 'Collections Framework',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Bucket Array', 'hashCode() & equals()', 'LinkedList to Red-Black Tree', 'TREEIFY_THRESHOLD = 8'],
        hint: 'Key hash determines bucket index; collisions chain in linked lists, turning into trees at threshold 8.',
        modelAnswer: 'HashMap uses an array of Node buckets indexed by (n - 1) & hash(key). Collisions chain via linked lists. In Java 8, when a bucket exceeds 8 entries and table capacity is >= 64, it converts to a Red-Black Tree (O(log n) lookup).'
      },
      {
        question: 'Explain the difference between HashMap and ConcurrentHashMap in a multi-threaded application.',
        category: 'Concurrency',
        type: 'debugging',
        difficulty: 'Intermediate',
        expectedTopics: ['Thread Safety', 'Segment Locking / CAS', 'ConcurrentModificationException'],
        hint: 'HashMap is not synchronized; ConcurrentHashMap uses fine-grained bucket synchronization and CAS.',
        modelAnswer: 'HashMap is unsynchronized and unsafe in concurrent writes. ConcurrentHashMap achieves high concurrency by avoiding full table locks, using CAS operations and node-level locking.'
      },
      {
        question: 'In Spring Boot, how does Dependency Injection and Inversion of Control (IoC) work with @Component and @Autowired?',
        category: 'Spring Framework',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['IoC Container', 'ApplicationContext', 'Constructor Injection'],
        hint: 'The container manages bean lifecycles and injects dependencies rather than manually using new.',
        modelAnswer: 'IoC transfers object lifecycle management to the Spring ApplicationContext. Annotations like @Component register beans, and constructor injection safely provides dependencies for testability and immutability.'
      },
      {
        question: 'How do you diagnose and resolve a memory leak in a Java application running in production?',
        category: 'JVM & Performance',
        type: 'debugging',
        difficulty: 'Intermediate',
        expectedTopics: ['Heap Dumps', 'VisualVM / Eclipse MAT', 'Static References', 'Unclosed Connections'],
        hint: 'Capture heap dumps with jcmd and analyze dominator trees for retained heap sizes.',
        modelAnswer: 'I capture heap dumps using jcmd or OutOfMemoryError flags and inspect them with Eclipse MAT. I examine retained memory trees to identify unclosed resources, uncleared static collections, or lingering event listeners.'
      }
    ],
    Advanced: [
      {
        question: 'How does Java Garbage Collection work across generational heaps (Young, Old, Metaspace) and how does G1 GC differ from ZGC?',
        category: 'JVM Internals',
        type: 'foundation',
        difficulty: 'Advanced',
        expectedTopics: ['Eden & Survivor Spaces', 'Minor vs Major GC', 'Mark-Sweep-Compact', 'Low Latency Concurrent Marking'],
        hint: 'Compare region-based evacuation in G1 with colored pointers and load barriers in ZGC.',
        modelAnswer: 'Short-lived objects allocate in Eden, move across Survivor spaces, and promote to Old generation. G1 GC partitions the heap into equal regions prioritizing garbage-first collection. ZGC uses colored pointers and load barriers for sub-millisecond pauses.'
      },
      {
        question: 'Explain the Java Memory Model (JMM), the volatile keyword, and memory barriers (happens-before relationship).',
        category: 'Concurrency Internals',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['CPU Caching & Visibility', 'Instruction Reordering', 'Happens-Before Consistency'],
        hint: 'Volatile prevents compiler reordering and forces CPU cache flushes to guarantee visibility.',
        modelAnswer: 'The JMM defines thread-memory interactions. The volatile keyword guarantees visibility across CPU caches and prevents instruction reordering with hardware memory barriers, establishing a formal happens-before relationship.'
      },
      {
        question: 'How do Virtual Threads (Project Loom) differ from platform threads in Java 21, and what is carrier thread pinning?',
        category: 'JVM Concurrency',
        type: 'foundation',
        difficulty: 'Advanced',
        expectedTopics: ['M:N Scheduling', 'Continuation Objects', 'Carrier Thread Pinning', 'synchronized Blocks'],
        hint: 'Virtual threads are lightweight user-mode threads scheduled onto carrier platform threads by the JVM.',
        modelAnswer: 'Virtual threads are lightweight M:N threads managed by the JVM rather than OS kernels. When blocking on I/O, the continuation unmounts from its carrier thread. Carrier pinning occurs when blocking inside synchronized blocks or native methods, preventing the carrier thread from being released.'
      },
      {
        question: 'Explain how the JVM JIT compiler operates (C1 Client vs C2 Server) and how escape analysis enables scalar replacement.',
        category: 'JVM Internals',
        type: 'foundation',
        difficulty: 'Advanced',
        expectedTopics: ['Tiered Compilation', 'Method Inlining', 'Escape Analysis', 'Scalar Replacement'],
        hint: 'C1 optimizes quickly; C2 performs deep profile-guided optimization. Escape analysis checks if objects escape method scope.',
        modelAnswer: 'Tiered compilation starts in interpreter mode, compiles hot methods via C1 with profiling counters, and promotes frequently executed loops to C2 for aggressive optimizations like inlining. Escape analysis determines if an object remains local to a method; if it does not escape, the JVM avoids heap allocation entirely via scalar replacement on stack registers.'
      },
      {
        question: 'How do lock-free data structures in Java utilize Compare-And-Swap (CAS) and how does the ABA problem get resolved?',
        category: 'Concurrency Internals',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Unsafe / VarHandle', 'AtomicReference', 'ABA Problem', 'AtomicStampedReference'],
        hint: 'Atomic operations use CPU CAS instructions; AtomicStampedReference adds a version tag to detect ABA.',
        modelAnswer: 'Lock-free algorithms use hardware CAS (Compare-And-Swap) instructions supported by VarHandle or Atomic classes to update state without thread blocking. The ABA problem occurs when a value changes from A to B and back to A, causing CAS to falsely succeed; it is resolved by coupling references with version timestamps using AtomicStampedReference.'
      }
    ]
  },

  // 2. FRONTEND DEVELOPER (React / Web)
  frontend: {
    Beginner: [
      {
        question: 'What is the Virtual DOM in React and how does reconciliation work?',
        category: 'React Core',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['In-Memory DOM Representation', 'Diffing Algorithm', 'Batching Updates', 'Minimizing Reflows'],
        hint: 'React keeps a lightweight tree in memory, diffs changes against the previous snapshot, and updates only changed DOM nodes.',
        modelAnswer: 'The Virtual DOM is a lightweight JavaScript representation of the real DOM. When state changes, React computes the diff between trees (reconciliation) and batches minimal real DOM updates, avoiding expensive browser layout and reflow cycles.'
      },
      {
        question: 'Explain the difference between let, const, and var in JavaScript.',
        category: 'JavaScript Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Block Scope vs Function Scope', 'Hoisting', 'Reassignment vs Mutation'],
        hint: 'var is function-scoped and hoisted; let and const are block-scoped.',
        modelAnswer: 'var is function-scoped and hoisted with undefined. let and const are block-scoped with a Temporal Dead Zone. const prevents variable reassignment, although properties of objects assigned to const can still be mutated.'
      },
      {
        question: 'What is the purpose of the key prop when rendering a list of elements in React?',
        category: 'React Core',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Stable Identity', 'List Reconciliation', 'Preventing Unnecessary Re-renders'],
        hint: 'Keys help React track which items were added, removed, or reordered.',
        modelAnswer: 'The key prop gives each list element a unique identity across renders, allowing React reconciliation to update or reorder specific items without re-rendering the entire list.'
      },
      {
        question: 'What is the difference between props and state in a React component?',
        category: 'React Core',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Unidirectional Data Flow', 'Immutable Props', 'Mutable Component State', 'Re-rendering'],
        hint: 'Props are passed from parent to child; state is managed locally inside the component.',
        modelAnswer: 'Props are read-only inputs passed down from parent components. State is internal data managed within the component (via useState) that triggers a re-render when modified.'
      },
      {
        question: 'Explain the CSS Box Model and how box-sizing: border-box differs from content-box.',
        category: 'CSS & Layout',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Content, Padding, Border, Margin', 'Total Width Calculation'],
        hint: 'In border-box, padding and border are included inside the declared width.',
        modelAnswer: 'The CSS Box Model consists of content, padding, border, and margin. In standard content-box, padding and borders increase total element width. In border-box, padding and borders are contained within the declared width, making layout math straightforward.'
      },
      {
        question: 'What is the purpose of the useEffect hook in React and when does its cleanup function run?',
        category: 'React Hooks',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Side Effects', 'Dependency Array', 'Cleanup on Unmount / Next Effect'],
        hint: 'Used for subscriptions, data fetching, or timers; cleanup runs on unmount or before the effect re-runs.',
        modelAnswer: 'useEffect manages side effects like API fetching and DOM listeners. The cleanup function runs before the component unmounts or before re-running when dependencies change, preventing memory leaks.'
      },
      {
        question: 'What is event delegation in JavaScript and why is it useful?',
        category: 'JavaScript DOM',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Event Bubbling', 'Single Event Listener', 'Dynamic Elements'],
        hint: 'Instead of attaching listeners to every button, attach one listener to the parent container.',
        modelAnswer: 'Event delegation uses event bubbling to listen for events on a parent element instead of attaching listeners to multiple individual children, saving memory and handling dynamically created elements.'
      },
      {
        question: 'Explain how closures work in JavaScript with a simple practical example.',
        category: 'JavaScript Core',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Lexical Scope', 'Inner Function Access', 'Data Privacy'],
        hint: 'A function bundled together with references to its surrounding lexical environment.',
        modelAnswer: 'A closure is created when an inner function retains access to variables in its outer enclosing function even after the outer function has returned. Commonly used for data privacy and function factories.'
      }
    ],
    Intermediate: [
      {
        question: 'How do you optimize a React application that is experiencing slow re-renders and laggy input?',
        category: 'React Performance',
        type: 'debugging',
        difficulty: 'Intermediate',
        expectedTopics: ['React.memo', 'useCallback & useMemo', 'Lifting Content Up', 'Code Splitting / Suspense'],
        hint: 'Profile with React DevTools Profiler, memoize heavy components, and virtualize large lists.',
        modelAnswer: 'I profile using React DevTools, memoize subtrees with React.memo, stabilize references with useCallback/useMemo, window long lists with virtualization, and code-split routes with React.lazy and Suspense.'
      },
      {
        question: 'Explain the JavaScript event loop, microtasks (Promises), and macrotasks (setTimeout).',
        category: 'JavaScript Internals',
        type: 'foundation',
        difficulty: 'Intermediate',
        expectedTopics: ['Call Stack', 'Microtask Queue', 'Macrotask Queue / Callback Queue', 'Execution Order'],
        hint: 'Microtasks (Promises) drain completely before the next macrotask (setTimeout) is processed.',
        modelAnswer: 'When the call stack clears, the event loop drains the entire microtask queue (Promises, queueMicrotask) before picking the next macrotask (setTimeout, I/O events). Microtasks take priority.'
      }
    ],
    Advanced: [
      {
        question: 'Explain how React Concurrent Mode, Server Components (RSC), and Suspense streaming work under the hood.',
        category: 'React Internals',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Fiber Architecture', 'Interruptible Rendering', 'Streaming HTML', 'Zero Bundle Size Components'],
        hint: 'Fiber breaks work into units so React can yield back to the browser for high-priority user input.',
        modelAnswer: 'React Fiber enables interruptible rendering. In Concurrent Mode, long renders yield to process urgent user interactions. React Server Components render exclusively on the server, streaming JSON structures with zero client bundle overhead.'
      }
    ]
  },

  // 3. FULL STACK DEVELOPER
  fullstack: {
    Beginner: [
      {
        question: 'What is the role of REST APIs and what are the standard HTTP methods used (GET, POST, PUT, DELETE)?',
        category: 'API & Architecture',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Stateless Communication', 'Idempotency', 'HTTP Verbs', 'Status Codes'],
        hint: 'GET retrieves, POST creates, PUT updates, DELETE removes.',
        modelAnswer: 'REST is a stateless client-server architectural style. GET retrieves data, POST creates resources, PUT replaces existing resources (idempotent), and DELETE removes resources.'
      },
      {
        question: 'Explain how asynchronous programming works in Node.js with async/await and Promises.',
        category: 'Node.js Backend',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Non-blocking I/O', 'Single-threaded Concurrency', 'try/catch Error Handling'],
        hint: 'Node.js handles thousands of simultaneous connections on a single thread by offloading I/O operations.',
        modelAnswer: 'Node.js uses non-blocking I/O. Promises represent future results of async tasks. Async/await provides synchronous-style syntax over Promises using try/catch for clean error handling.'
      },
      {
        question: 'What is the difference between SQL (Relational) and NoSQL (e.g. MongoDB) databases?',
        category: 'Databases',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Schema Strictness vs Flexibility', 'Tables vs Documents', 'JOINs vs Embedding', 'ACID Transactions'],
        hint: 'Relational tables with strict schemas vs flexible document collections.',
        modelAnswer: 'SQL databases (PostgreSQL) use rigid schemas, foreign keys, and table JOINs with strict ACID guarantees. NoSQL databases (MongoDB) store flexible JSON-like documents, well-suited for rapid schema iteration and horizontal scaling.'
      },
      {
        question: 'What is middleware in Express.js and how does the next() function operate?',
        category: 'Node.js Backend',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Request-Response Pipeline', 'Authentication Middleware', 'Error Handling Middleware'],
        hint: 'Middleware functions run in sequence and pass control using next().',
        modelAnswer: 'Middleware functions execute in the Express request-response cycle. They inspect or modify req and res objects, and invoke next() to pass execution to the subsequent handler or return a response.'
      },
      {
        question: 'How do you securely handle user authentication with JWT (JSON Web Tokens) in a full-stack app?',
        category: 'Security & Auth',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Header, Payload, Signature', 'HttpOnly Cookies vs LocalStorage', 'Token Verification'],
        hint: 'JWT contains 3 dot-separated parts; store in HttpOnly cookies to protect from XSS.',
        modelAnswer: 'A JWT contains Header, Payload, and Signature. The backend signs it on login. Clients attach it via Authorization headers or secure HttpOnly cookies (which protect against XSS token theft).'
      },
      {
        question: 'What is CORS (Cross-Origin Resource Sharing) and why does the browser block cross-origin requests?',
        category: 'Web Security',
        type: 'debugging',
        difficulty: 'Beginner',
        expectedTopics: ['Same-Origin Policy', 'Preflight OPTIONS Request', 'Access-Control-Allow-Origin Header'],
        hint: 'Browser security restricts websites at one domain from making API calls to another domain without permission.',
        modelAnswer: 'CORS is a browser security policy restricting web pages from making API calls to a different origin. The server must send Access-Control-Allow-Origin headers explicitly permitting the client domain.'
      }
    ],
    Intermediate: [
      {
        question: 'How do you design database indexing in MongoDB or PostgreSQL to optimize slow queries, and what are compound indexes?',
        category: 'Databases',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['B-Tree Indexing', 'Compound Indexes (Equality, Sort, Range)', 'EXPLAIN Plan', 'Write Overhead'],
        hint: 'Follow the ESR rule: Equality filters first, Sort fields second, Range filters third.',
        modelAnswer: 'Indexes use B-Trees to avoid full collection scans. Compound indexes cover multi-field queries and must follow the ESR rule (Equality first, Sort second, Range third) to maximize index selectivity.'
      }
    ],
    Advanced: [
      {
        question: 'How would you architect a distributed rate-limiting service capable of handling 50,000 requests per second across multiple server instances?',
        category: 'System Design',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Redis Sliding Window / Token Bucket', 'Lua Scripts for Atomicity', 'Distributed Synchronization'],
        hint: 'Atomic Redis Lua scripts eliminate race conditions across multiple application server nodes.',
        modelAnswer: 'I implement a distributed sliding window counter using a Redis cluster. By executing atomic Lua scripts directly on Redis, we track timestamps without distributed race conditions, falling back to local in-memory token buckets if the cache cluster temporarily disconnects.'
      }
    ]
  },

  // 4. CODING & DATA STRUCTURES & ALGORITHMS (DSA)
  dsa: {
    Beginner: [
      {
        question: 'What is Big-O notation and what are the time and space complexities of common sorting algorithms (Bubble Sort vs Merge Sort)?',
        category: 'Complexity & Algorithms',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Asymptotic Growth', 'O(n^2) vs O(n log n)', 'Auxiliary Space'],
        hint: 'Bubble sort is quadratic O(n^2); Merge sort divides in half recursively with O(n log n).',
        modelAnswer: 'Big-O describes runtime and memory growth as input size n increases. Bubble Sort has O(n^2) time and O(1) space. Merge Sort has guaranteed O(n log n) time and O(n) auxiliary space due to merge arrays.'
      },
      {
        question: 'How does a Hash Table achieve O(1) average time complexity for lookups and insertions?',
        category: 'Data Structures',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Hash Function', 'Bucket Array Indexing', 'Collision Handling (Chaining / Open Addressing)', 'Load Factor'],
        hint: 'Hash function maps keys directly to an array bucket index in constant time.',
        modelAnswer: 'A Hash Table converts keys into numerical bucket indices via a hash function. Collisions are handled via separate chaining or open addressing. With a balanced load factor, lookups and insertions take O(1) average time.'
      },
      {
        question: 'Explain the difference between a Stack (LIFO) and a Queue (FIFO) and give a practical software use case for each.',
        category: 'Data Structures',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['LIFO vs FIFO', 'Call Stack / Undo Operation', 'Print Queue / Message Queue'],
        hint: 'Stack is Last-In-First-Out; Queue is First-In-First-Out.',
        modelAnswer: 'A Stack is Last-In-First-Out (LIFO), used in browser back-history and runtime call stacks. A Queue is First-In-First-Out (FIFO), used in asynchronous message queues and print spoolers.'
      },
      {
        question: 'How does Binary Search work and what prerequisite must the input array satisfy?',
        category: 'Algorithms',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Sorted Array Prerequisite', 'Divide and Conquer', 'O(log n) Complexity'],
        hint: 'The array must be sorted. Each step eliminates half the remaining elements.',
        modelAnswer: 'Binary Search requires a sorted array. It compares the target with the middle element and discards the unneeded half, achieving O(log n) time complexity.'
      },
      {
        question: 'What is a Linked List and how does a Singly Linked List differ from a Doubly Linked List?',
        category: 'Data Structures',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Node Structure', 'Next vs Previous Pointers', 'Memory Overhead'],
        hint: 'Singly has only a next pointer; Doubly has both next and previous pointers.',
        modelAnswer: 'A Linked List stores elements in nodes linked by pointers. Singly Linked Lists store only a next pointer. Doubly Linked Lists store next and previous pointers, allowing bidirectional traversal at the expense of extra memory.'
      }
    ],
    Intermediate: [
      {
        question: 'Explain Breadth-First Search (BFS) versus Depth-First Search (DFS) on trees/graphs and when to prefer one over the other.',
        category: 'Graph Algorithms',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Queue for BFS', 'Stack/Recursion for DFS', 'Shortest Path in Unweighted Graph', 'Cycle Detection'],
        hint: 'BFS uses a Queue for shortest paths; DFS uses recursion/Stack for pathfinding or topological sort.',
        modelAnswer: 'BFS explores level-by-level using a Queue, making it optimal for finding shortest paths in unweighted graphs. DFS explores deep along paths using a Stack/recursion, ideal for topological sorting and cycle detection.'
      },
      {
        question: 'What is Dynamic Programming and what two key characteristics must a problem have to be solved using DP?',
        category: 'Dynamic Programming',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Overlapping Subproblems', 'Optimal Substructure', 'Memoization (Top-Down)', 'Tabulation (Bottom-Up)'],
        hint: 'Overlapping subproblems and optimal substructure.',
        modelAnswer: 'Dynamic Programming solves problems by combining solutions to subproblems. The two requirements are Overlapping Subproblems (subproblems are repeated) and Optimal Substructure (optimal global solution incorporates optimal subproblem solutions).'
      }
    ],
    Advanced: [
      {
        question: 'How does Dijkstra algorithm find the shortest path in a weighted graph, and why does it fail with negative edge weights?',
        category: 'Advanced Graph Algorithms',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Min-Priority Queue', 'Greedy Relaxation', 'O((V + E) log V)', 'Bellman-Ford for Negative Edges'],
        hint: 'Greedy assumption fails if negative weights could later decrease an already finalized distance.',
        modelAnswer: 'Dijkstra maintains a Min-Priority Queue of unsettled vertices and greedily relaxes edges in O((V + E) log V). It assumes finalized distances never decrease, which is violated by negative edges; Bellman-Ford must be used instead.'
      }
    ]
  },

  // 5. PYTHON DEVELOPER
  python: {
    Beginner: [
      {
        question: 'What is the difference between a list and a tuple in Python?',
        category: 'Python Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Mutability vs Immutability', 'Memory Footprint', 'Hashability as Dictionary Keys'],
        hint: 'Lists are mutable with square brackets; tuples are immutable with parentheses.',
        modelAnswer: 'Lists are mutable sequences defined with [] that can be modified. Tuples are immutable sequences defined with () that consume less memory and can be used as dictionary keys.'
      },
      {
        question: 'Explain how memory management and Garbage Collection work in Python (Reference Counting & Cyclic GC).',
        category: 'Python Fundamentals',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Reference Counting', 'Cyclic Garbage Collector', 'gc module', 'Generational Collection'],
        hint: 'Python primarily tracks reference counts, with a cyclic garbage collector resolving circular references.',
        modelAnswer: 'Python primarily uses reference counting: when references drop to zero, memory is freed immediately. A generational cyclical garbage collector runs periodically to detect and clean up circular references.'
      },
      {
        question: 'What are Python decorators and how do they work?',
        category: 'Python Core',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['First-Class Functions', 'Higher-Order Functions', '@wraps Decorator', 'Wrapper Function'],
        hint: 'A decorator wraps a function with additional behavior without modifying its source.',
        modelAnswer: 'In Python, functions are first-class citizens. A decorator takes a function as input, wraps it with additional functionality (logging, timing, auth), and returns the enhanced wrapper.'
      },
      {
        question: 'What are generators in Python and how does the yield keyword differ from return?',
        category: 'Python Core',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Lazy Evaluation', 'Memory Efficiency', 'Iterators & next()'],
        hint: 'Yield produces one item at a time lazily and preserves function state.',
        modelAnswer: 'Generators produce values on demand using lazy evaluation via the yield keyword. Unlike return, yield pauses execution and preserves local state, saving memory with large datasets.'
      }
    ],
    Intermediate: [
      {
        question: 'What is the Global Interpreter Lock (GIL) in CPython and how does it impact multi-threading vs multi-processing?',
        category: 'Python Internals',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Single Thread Bytecode Execution', 'CPU-Bound vs I/O-Bound Tasks', 'multiprocessing Module', 'AsyncIO'],
        hint: 'GIL allows only one native thread to execute Python bytecode at a time.',
        modelAnswer: 'The GIL is a mutex in CPython preventing multiple native threads from executing Python bytecode at once. Multi-threading benefits I/O-bound tasks, while CPU-bound tasks require the multiprocessing module.'
      }
    ],
    Advanced: [
      {
        question: 'How do you design an asynchronous distributed task processing pipeline in Python using Celery and Redis?',
        category: 'Distributed Systems',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Task Broker & Result Backend', 'Idempotency', 'Dead Letter Queues', 'Worker Prefetch'],
        hint: 'Ensure idempotency, tune worker prefetch, and use exponential backoff retries.',
        modelAnswer: 'I configure Celery with Redis as broker. Tasks are designed to be idempotent using unique transaction keys. We tune worker prefetch multipliers to prevent queue blocking and route persistent failures to dead-letter queues.'
      }
    ]
  },

  // 6. EMBEDDED SYSTEMS / FIRMWARE
  embedded: {
    Beginner: [
      {
        question: 'What is the difference between a microcontroller (MCU) and a microprocessor (MPU)?',
        category: 'Embedded Hardware',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['On-Chip Flash/RAM', 'Peripherals (ADC, Timers, UART)', 'External Memory Bus'],
        hint: 'An MCU integrates CPU, RAM, and Flash on one chip; an MPU requires external memory.',
        modelAnswer: 'An MCU integrates CPU, RAM, Flash, and hardware peripherals (GPIO, Timers, ADC) on a single die for real-time control. An MPU provides only the processor core and requires external RAM and storage.'
      },
      {
        question: 'Explain what an Interrupt Service Routine (ISR) is and what restrictions apply inside an ISR.',
        category: 'Firmware & Interrupts',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Hardware Interrupt Vector', 'Minimal Execution Time', 'No Blocking / Delays', 'volatile Flag Variables'],
        hint: 'ISRs must execute fast; never call blocking delays or dynamic memory allocation.',
        modelAnswer: 'An ISR executes when a hardware interrupt triggers. It must be ultra-fast, never block or delay, never call malloc, and shared variables must be declared volatile.'
      },
      {
        question: 'What does the volatile keyword in C do when developing embedded firmware?',
        category: 'Embedded C',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Preventing Compiler Optimization', 'Memory-Mapped Hardware Registers', 'ISR Shared Variables'],
        hint: 'Tells the compiler that variable values can change outside the immediate program flow.',
        modelAnswer: 'The volatile keyword tells the compiler optimizer that a variable value can change unexpectedly (by hardware registers or an ISR), forcing direct memory reads on every access.'
      },
      {
        question: 'Compare I2C and SPI communication protocols in terms of wire count, speed, and communication mode.',
        category: 'Serial Protocols',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['I2C (SDA, SCL, Half-Duplex, Pull-up Resistors)', 'SPI (MOSI, MISO, SCK, CS, Full-Duplex, Higher Speed)'],
        hint: 'I2C uses 2 wires with addresses; SPI uses 4 wires with chip select and is full-duplex.',
        modelAnswer: 'I2C uses 2 open-drain wires (SDA, SCL) with pull-up resistors in half-duplex. SPI uses 4 wires (MOSI, MISO, SCK, CS) in full-duplex, achieving much higher data throughput.'
      },
      {
        question: 'What is a Watchdog Timer (WDT) and how does it prevent firmware lockup?',
        category: 'System Reliability',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Hardware Countdown Timer', 'Kicking/Feeding the Dog', 'Automatic System Reset on Hang'],
        hint: 'Firmware must periodically refresh the timer; if it freezes, the timer underflows and resets the MCU.',
        modelAnswer: 'A Watchdog Timer counts down continuously. If firmware hangs or enters an infinite loop and fails to refresh it in time, the timer triggers a hardware reset to recover system operation.'
      }
    ],
    Intermediate: [
      {
        question: 'How do you prevent race conditions and priority inversion when sharing data between tasks in FreeRTOS?',
        category: 'RTOS Concurrency',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Mutex with Priority Inheritance', 'Semaphores vs Queues', 'Critical Sections'],
        hint: 'Priority inheritance allows a low-priority task holding a mutex to temporarily elevate its priority.',
        modelAnswer: 'Use FreeRTOS Mutexes with Priority Inheritance, where a lower-priority task holding the mutex temporarily inherits the priority of blocked higher-priority tasks, preventing unbounded priority inversion.'
      }
    ],
    Advanced: [
      {
        question: 'How do you design a fail-safe Over-The-Air (OTA) dual-bank bootloader for an ARM Cortex-M microcontroller?',
        category: 'Bootloader & Security',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Dual Flash Bank Partitioning', 'Golden Image Fallback', 'Cryptographic Signature Verification'],
        hint: 'Dual-bank flash ensures that if power cuts mid-update, the bootloader rolls back to the verified image.',
        modelAnswer: 'Partition flash into active Slot A, staging Slot B, and Bootloader. New images flash to Slot B. The bootloader cryptographically validates signatures before flipping boot vectors, falling back to Slot A if validation fails.'
      }
    ]
  },

  // 7. DEVOPS & CLOUD
  devops: {
    Beginner: [
      {
        question: 'What is the difference between a Docker container and a Virtual Machine (VM)?',
        category: 'DevOps & Containers',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Shared Host OS Kernel', 'Hypervisor vs Container Engine', 'Startup Time & Resource Overhead'],
        hint: 'Containers share the host kernel; VMs run full separate guest OSs via hypervisors.',
        modelAnswer: 'VMs run complete guest operating systems on top of hypervisors with high memory overhead. Containers share the host OS kernel and isolate user space using Linux namespaces and cgroups, making them fast and lightweight.'
      },
      {
        question: 'What is CI/CD (Continuous Integration / Continuous Deployment) and what are its core benefits?',
        category: 'DevOps Pipelines',
        type: 'foundation',
        difficulty: 'Beginner',
        expectedTopics: ['Automated Testing & Builds', 'Frequent Small Releases', 'Fast Feedback Loop'],
        hint: 'Automates linting, building, and deploying code on every push.',
        modelAnswer: 'CI automatically builds and tests code upon commit. CD automatically deploys validated builds to production or staging, catching regressions early and speeding delivery.'
      },
      {
        question: 'Explain Infrastructure as Code (IaC) and the difference between Terraform and Ansible.',
        category: 'Cloud & Infrastructure',
        type: 'practical',
        difficulty: 'Beginner',
        expectedTopics: ['Declarative vs Imperative', 'State Management', 'Provisioning vs Configuration Management'],
        hint: 'Terraform provisions cloud resources; Ansible configures software inside servers.',
        modelAnswer: 'IaC defines infrastructure in version-controlled configuration files. Terraform specializes in declarative cloud provisioning (VPCs, databases). Ansible specializes in server configuration management.'
      }
    ],
    Intermediate: [
      {
        question: 'How does Kubernetes manage pod scheduling, self-healing, and service routing with Deployments and Services?',
        category: 'Kubernetes',
        type: 'practical',
        difficulty: 'Intermediate',
        expectedTopics: ['Kube-Scheduler', 'ReplicaSets & Restart Policies', 'ClusterIP & Ingress'],
        hint: 'ReplicaSets maintain pod counts; Services provide stable virtual IPs and load balance traffic.',
        modelAnswer: 'Kube-Scheduler binds pods to nodes. Deployments manage ReplicaSets to maintain desired pod counts (self-healing if nodes fail). Services route and load-balance traffic across pods via label selectors.'
      }
    ],
    Advanced: [
      {
        question: 'How do you design a zero-downtime Blue/Green or Canary deployment pipeline with automated rollback based on Prometheus metrics?',
        category: 'Advanced CI/CD',
        type: 'practical',
        difficulty: 'Advanced',
        expectedTopics: ['Canary Traffic Splitting', 'Prometheus Alert Metrics', 'Automated Rollback Triggers'],
        hint: 'Route 5% of traffic to the new version and roll back immediately if p99 latency or 5xx errors spike.',
        modelAnswer: 'Using a service mesh like Istio or Argo Rollouts, the pipeline routes 5% of traffic to Canary. Prometheus monitors error rates and p99 latency. If thresholds breach, the pipeline automatically aborts and routes 100% back to stable.'
      }
    ]
  },

  // 8. HR / BEHAVIORAL
  hr: {
    Beginner: [
      {
        question: 'Tell me about yourself, your educational background, and why you are interested in this role.',
        category: 'Personal Introduction',
        type: 'behavioral',
        difficulty: 'Beginner',
        expectedTopics: ['Brief Background', 'Key Projects / Technical Skills', 'Enthusiasm for Company & Role'],
        hint: 'Present-Past-Future: current skills, relevant background, and why this role excites you.',
        modelAnswer: 'Use the Present-Past-Future framework: describe current technical focus, highlight relevant projects and academic foundation, and explain why this specific company aligns with your career trajectory.'
      },
      {
        question: 'Describe a challenging project you worked on. What was your role and how did you overcome hurdles?',
        category: 'Project Experience',
        type: 'project',
        difficulty: 'Beginner',
        expectedTopics: ['STAR Method (Situation, Task, Action, Result)', 'Technical Problem-Solving', 'Ownership'],
        hint: 'Use the STAR format: clarify Situation, Task, your specific Actions, and the quantifiable Result.',
        modelAnswer: 'Structure using STAR: describe the Situation, define your specific Task, detail your Actions (technologies researched, architecture decisions, debugging steps), and conclude with the measurable Result.'
      },
      {
        question: 'How do you handle working on a team project when there is disagreement on technical implementation?',
        category: 'Collaboration & Conflict',
        type: 'behavioral',
        difficulty: 'Beginner',
        expectedTopics: ['Active Listening', 'Objective Trade-off Evaluation', 'Consensus & Team First'],
        hint: 'Listen actively, evaluate trade-offs objectively based on requirements, and align on team goals.',
        modelAnswer: 'I listen actively to understand their perspective. We evaluate pros and cons based on project requirements and maintainability, building quick prototypes or benchmarks if needed to reach consensus.'
      },
      {
        question: 'Where do you see yourself professionally in the next two to three years?',
        category: 'Career Growth',
        type: 'behavioral',
        difficulty: 'Beginner',
        expectedTopics: ['Skill Mastery', 'Increasing Technical Ownership', 'Mentorship & Impact'],
        hint: 'Express enthusiasm for skill mastery, taking ownership of features, and contributing to team impact.',
        modelAnswer: 'Over the next 2-3 years, I want to master my engineering craft, autonomously deliver reliable production features, deepen my system architecture foundations, and contribute to team success.'
      }
    ],
    Intermediate: [
      {
        question: 'Tell me about a time you made a technical mistake or introduced a bug into a project. How did you handle it?',
        category: 'Accountability & Learning',
        type: 'behavioral',
        difficulty: 'Intermediate',
        expectedTopics: ['Ownership & Transparency', 'Immediate Remediation', 'Root Cause Analysis', 'Preventative Action'],
        hint: 'Own the mistake, explain the immediate fix, and what automated checks you added to prevent recurrence.',
        modelAnswer: 'I immediately alerted the team and took ownership. I rolled back the change to restore stability, performed a root cause analysis, and added automated regression tests in CI to ensure it could not recur.'
      }
    ],
    Advanced: [
      {
        question: 'Describe how you handle conflicting priorities from multiple stakeholders under tight delivery deadlines.',
        category: 'Leadership & Prioritization',
        type: 'behavioral',
        difficulty: 'Advanced',
        expectedTopics: ['Impact vs Effort Matrix', 'Transparent Communication', 'Negotiating Scope / Phased Rollout'],
        hint: 'Map impact vs effort, communicate trade-offs, and negotiate phased delivery without sacrificing quality.',
        modelAnswer: 'I map requests against business impact and technical effort, communicating transparently with stakeholders to negotiate an MVP delivery for launch followed by iterative enhancements.'
      }
    ]
  }
};

/**
 * Normalizes role text into a canonical key in QUESTION_BANK
 */
function normalizeRole(roleText) {
  if (!roleText || typeof roleText !== 'string') return 'fullstack';
  const lower = roleText.toLowerCase();

  if (lower.includes('embed') || lower.includes('firmware') || lower.includes('iot') || lower.includes('microcontroller') || lower.includes('stm32') || lower.includes('hardware')) {
    return 'embedded';
  }
  if (lower.includes('java') || lower.includes('spring')) {
    return 'java';
  }
  if (lower.includes('front') || lower.includes('react') || lower.includes('ui') || lower.includes('web developer')) {
    return 'frontend';
  }
  if (lower.includes('python') || lower.includes('django') || lower.includes('fastapi') || lower.includes('machine learning') || lower.includes('data engineer')) {
    return 'python';
  }
  if (lower.includes('devops') || lower.includes('cloud') || lower.includes('infra') || lower.includes('sre') || lower.includes('kubernetes')) {
    return 'devops';
  }
  if (lower.includes('dsa') || lower.includes('algorithm') || lower.includes('coding') || lower.includes('data structure')) {
    return 'dsa';
  }
  if (lower.includes('hr') || lower.includes('behavioral') || lower.includes('culture') || lower.includes('people')) {
    return 'hr';
  }

  return 'fullstack';
}

/**
 * Standardizes requested difficulty
 */
function normalizeDifficulty(difficulty) {
  if (!difficulty || typeof difficulty !== 'string') return 'Beginner';
  const lower = difficulty.trim().toLowerCase();
  if (lower.includes('adapt')) return 'Adaptive';
  if (lower.includes('adv')) return 'Advanced';
  if (lower.includes('inter') || lower.includes('mid')) return 'Intermediate';
  return 'Beginner'; // Default to beginner-friendly
}

/**
 * Generates an adaptive/diverse interview question set
 */
function generateQuestionsFromBank({
  role = 'Software Engineer',
  company = '',
  difficulty = 'Beginner',
  interviewType = 'Mixed',
  count = 5,
  excludeQuestions = [],
  resumeData = null
}) {
  const normRole = normalizeRole(role);
  const normDiff = normalizeDifficulty(difficulty);
  const targetDiff = normDiff === 'Adaptive' ? 'Beginner' : normDiff;
  const safeCount = Math.min(20, Math.max(1, parseInt(count, 10) || 5));

  const candidateProjects = (resumeData?.projects || [])
    .map(p => {
      if (!p) return '';
      if (typeof p === 'string') return p.trim();
      return (p.title || p.name || (p.toObject ? p.toObject().title : '') || '').trim();
    })
    .filter(Boolean);

  const isCodingDSA = /coding|dsa|algorithm/i.test(interviewType);
  const isHR = /hr|behavioral/i.test(interviewType);
  const isMixed = /mixed/i.test(interviewType);

  const selected = [];
  const seenInThisSession = [];

  // 1. If candidate has relevant projects, guarantee one dedicated project challenge question
  if (candidateProjects.length > 0 && !isHR && !isCodingDSA) {
    const projectTemplates = [
      (p) => `In your project "${p}", how did you design the core architecture and what was a key technical challenge you diagnosed and resolved?`,
      (p) => `For your project "${p}", what engineering trade-offs did you evaluate when selecting your technology stack and data models?`,
      (p) => `Regarding "${p}", how did you handle state management, asynchronous data flows, and error handling for production resilience?`,
      (p) => `Reflecting on "${p}", what performance bottlenecks or scalability limitations did you identify, and how would you optimize them further?`,
      (p) => `In your project "${p}", walk me through an end-to-end user workflow and how data flows through each layer of your stack.`
    ];

    let chosenProjectQ = null;
    for (const proj of candidateProjects) {
      for (const tmpl of projectTemplates) {
        const candidateQ = tmpl(proj);
        if (!isSemanticDuplicate(candidateQ, excludeQuestions, 0.45) && !seenInThisSession.includes(candidateQ)) {
          chosenProjectQ = candidateQ;
          break;
        }
      }
      if (chosenProjectQ) break;
    }

    if (!chosenProjectQ && candidateProjects.length > 0) {
      // Deterministic dynamic variant if all templates were previously seen
      chosenProjectQ = `In your project "${candidateProjects[0]}", what testing strategy and deployment considerations did you implement to ensure software quality?`;
    }

    if (chosenProjectQ) {
      selected.push({
        id: `q-proj-${Date.now()}`,
        question: chosenProjectQ,
        category: 'Project Architecture',
        type: 'project',
        difficulty: targetDiff,
        expectedTopics: ['Project Architecture', 'System Modularity', 'Problem Solving', 'Data Flow'],
        hint: 'Use the STAR method: situation, task, architectural decisions, and concrete result.',
        modelAnswer: 'In architecting the project, I established a modular service layer separating business logic from data access. Key technical challenges included handling concurrent state and latency bottlenecks, which were diagnosed using profiling tools and resolved with asynchronous queuing and indexed caching strategies.',
        sampleGoodAnswer: 'In architecting the project, I established a modular service layer separating business logic from data access. Key technical challenges included handling concurrent state and latency bottlenecks, which were diagnosed using profiling tools and resolved with asynchronous queuing and indexed caching strategies.'
      });
      seenInThisSession.push(chosenProjectQ);
    }
  }

  // 2. Build Primary Target Pool (STRICTLY matching the target difficulty first)
  const primaryTargetPool = [];

  if (isCodingDSA) {
    if (QUESTION_BANK.dsa[targetDiff]) primaryTargetPool.push(...QUESTION_BANK.dsa[targetDiff]);
  } else if (isHR) {
    if (QUESTION_BANK.hr[targetDiff]) primaryTargetPool.push(...QUESTION_BANK.hr[targetDiff]);
  } else {
    const primaryBank = QUESTION_BANK[normRole] || QUESTION_BANK.fullstack;
    if (primaryBank[targetDiff]) primaryTargetPool.push(...primaryBank[targetDiff]);

    if (isMixed) {
      if (QUESTION_BANK.hr[targetDiff]) primaryTargetPool.push(...QUESTION_BANK.hr[targetDiff]);
      if (QUESTION_BANK.dsa[targetDiff]) primaryTargetPool.push(...QUESTION_BANK.dsa[targetDiff]);
    }
  }

  // Filter out questions previously asked to THIS specific user
  const availableTarget = primaryTargetPool.filter(q => {
    return !isSemanticDuplicate(q.question, excludeQuestions, 0.48);
  });

  // Shuffle and select non-duplicate target difficulty questions
  const shuffledTarget = [...availableTarget].sort(() => 0.5 - Math.random());
  for (const item of shuffledTarget) {
    if (selected.length >= safeCount) break;
    if (!isSemanticDuplicate(item.question, seenInThisSession, 0.52)) {
      seenInThisSession.push(item.question);

      let customizedQuestion = item.question;
      if (company && company.trim() && !customizedQuestion.toLowerCase().includes(company.toLowerCase())) {
        if (customizedQuestion.includes('in your projects') || customizedQuestion.includes('in a production')) {
          customizedQuestion = customizedQuestion.replace('in a production', `at ${company} or in production`);
        }
      }

      selected.push({
        id: `q-${Date.now()}-${selected.length + 1}`,
        question: customizedQuestion,
        category: item.category || 'Technical',
        type: item.type || 'foundation',
        difficulty: item.difficulty || targetDiff,
        expectedTopics: item.expectedTopics || [],
        hint: item.hint || 'Focus on core fundamentals and explain the underlying reasoning clearly.',
        modelAnswer: item.modelAnswer || 'A structured explanation covering definitions, trade-offs, and examples.',
        sampleGoodAnswer: item.modelAnswer || 'A structured explanation covering definitions, trade-offs, and examples.'
      });
    }
  }

  // 3. Fallback pool: ONLY if primaryTargetPool ran out of non-duplicate questions
  if (selected.length < safeCount) {
    const fallbackPool = [];
    const primaryBank = QUESTION_BANK[normRole] || QUESTION_BANK.fullstack;

    if (isCodingDSA) {
      if (targetDiff === 'Beginner' && QUESTION_BANK.dsa.Intermediate) fallbackPool.push(...QUESTION_BANK.dsa.Intermediate);
      if (targetDiff === 'Advanced' && QUESTION_BANK.dsa.Intermediate) fallbackPool.push(...QUESTION_BANK.dsa.Intermediate);
    } else if (isHR) {
      if (targetDiff === 'Beginner' && QUESTION_BANK.hr.Intermediate) fallbackPool.push(...QUESTION_BANK.hr.Intermediate);
      if (targetDiff === 'Advanced' && QUESTION_BANK.hr.Intermediate) fallbackPool.push(...QUESTION_BANK.hr.Intermediate);
    } else {
      if (targetDiff === 'Beginner') {
        if (primaryBank.Intermediate) fallbackPool.push(...primaryBank.Intermediate);
      } else if (targetDiff === 'Advanced') {
        if (primaryBank.Intermediate) fallbackPool.push(...primaryBank.Intermediate);
      } else {
        if (primaryBank.Beginner) fallbackPool.push(...primaryBank.Beginner);
        if (primaryBank.Advanced) fallbackPool.push(...primaryBank.Advanced);
      }
    }

    const availableFallback = fallbackPool.filter(q => {
      return !isSemanticDuplicate(q.question, excludeQuestions, 0.48) && !isSemanticDuplicate(q.question, seenInThisSession, 0.52);
    });

    const shuffledFallback = [...availableFallback].sort(() => 0.5 - Math.random());
    for (const item of shuffledFallback) {
      if (selected.length >= safeCount) break;
      seenInThisSession.push(item.question);
      selected.push({
        id: `q-fb-${Date.now()}-${selected.length + 1}`,
        question: item.question,
        category: item.category || 'Technical',
        type: item.type || 'foundation',
        difficulty: item.difficulty || targetDiff,
        expectedTopics: item.expectedTopics || [],
        hint: item.hint || 'Focus on core fundamentals and explain the underlying reasoning clearly.',
        modelAnswer: item.modelAnswer || 'A structured explanation covering definitions, trade-offs, and examples.',
        sampleGoodAnswer: item.modelAnswer || 'A structured explanation covering definitions, trade-offs, and examples.'
      });
    }
  }

  // 4. If still below safeCount, generate fresh unique procedural questions strictly tailored to target difficulty
  const beginnerAspects = [
    'structuring clean and readable code functions',
    'debugging syntax errors and common runtime exceptions',
    'writing basic unit tests to verify component behavior',
    'choosing appropriate variable scopes and basic data types',
    'managing project modules and standard imports',
    'handling null or undefined values safely without crashes',
    'working with git version control for branching and commits',
    'following standard coding style conventions and naming guidelines',
    'understanding standard REST API request and response structures',
    'implementing simple algorithms and list traversals',
    'organizing component folder structures for readability',
    'validating user input in basic web forms',
    'handling asynchronous operations with async/await and promises',
    'understanding standard HTTP status codes like 200, 400, 404, and 500',
    'using browser developer tools to inspect network requests and console errors',
    'preventing unnecessary re-renders in UI components',
    'writing descriptive comments and documentation for teammates',
    'handling basic authentication tokens in request headers',
    'structuring relational table columns or document fields',
    'explaining time and space complexity with basic Big-O notation',
    'setting up environment variables securely in .env files',
    'parsing JSON payloads and safely handling serialization errors',
    'writing modular helper utility functions for code reuse',
    'understanding the difference between client-side and server-side execution',
    'implementing simple search and filter operations on lists'
  ];

  const intermediateAspects = [
    'optimizing database queries and adding appropriate indexes',
    'structuring asynchronous background jobs and message queues',
    'preventing memory leaks and resource exhaustion under sustained load',
    'implementing circuit breaker patterns and resilient API retries',
    'setting up automated CI/CD pipeline tests and code linting',
    'refactoring tightly coupled legacy code into modular services',
    'designing cache eviction and cache stampede protection',
    'managing state transitions and transaction rollbacks cleanly',
    'implementing role-based access control and token refresh mechanisms',
    'optimizing frontend bundle size with tree-shaking and dynamic imports',
    'handling rate limiting and throttling on sensitive endpoints',
    'profiling CPU and memory usage using runtime performance profilers',
    'structuring comprehensive integration tests against mock dependencies',
    'designing idempotent payment and order processing workflows',
    'setting up structured JSON logging with correlation IDs',
    'managing database schema migrations across release stages',
    'implementing graceful server shutdown and socket draining',
    'preventing cross-site scripting (XSS) and CSRF attacks',
    'orchestrating multi-container environments with Docker Compose',
    'designing real-time event broadcasting with WebSockets or SSE',
    'implementing optimistic locking for concurrent record updates',
    'monitoring service latency percentiles (p95, p99) and error budgets',
    'configuring reverse proxies and SSL/TLS termination',
    'automating canary deployments and health check probes',
    'managing state normalization in global frontend stores'
  ];

  const advancedAspects = [
    'tuning JVM / runtime internals and garbage collection pause times',
    'eliminating lock contention and race conditions in concurrent multi-threaded execution',
    'scaling distributed databases under high-throughput partition constraints',
    'designing zero-downtime database schema migrations for distributed clusters',
    'architecting fault-tolerant consensus mechanisms and event-driven sagas',
    'implementing high-performance memory serialization and zero-copy buffers',
    'handling split-brain scenarios and network partitions in distributed clusters',
    'designing globally distributed multi-region active-active architectures',
    'optimizing Linux kernel TCP socket buffers and connection backlog queues',
    'implementing custom memory allocators and off-heap cache storage',
    'designing distributed rate limiters using sliding window logs and Redis clusters',
    'architecting change data capture (CDC) pipelines with Debezium and Kafka',
    'implementing fine-grained distributed tracing across heterogeneous microservices',
    'preventing cascading cascading system failures through adaptive load shedding',
    'designing consistent hashing algorithms for distributed caching tiers',
    'managing cryptographic key rotation and zero-trust mutual TLS (mTLS)',
    'benchmarking CPU cache invalidation and false sharing in concurrent code',
    'implementing write-ahead logging (WAL) and crash recovery semantics',
    'tuning distributed consensus protocols like Raft or Paxos under network jitter',
    'designing event-sourcing architectures with CQRS read projections',
    'optimizing query planners and distributed join strategies across shards',
    'designing high-throughput log compaction and segment rolling in message brokers',
    'implementing real-time anomaly detection pipelines on streaming metrics',
    'architecting immutable infrastructure with automated rollbacks and chaos testing',
    'managing data retention, tiering, and compliance across global regions'
  ];

  const difficultyAspects = targetDiff === 'Advanced'
    ? advancedAspects
    : (targetDiff === 'Intermediate' ? intermediateAspects : beginnerAspects);

  const questionTemplates = [
    (focus, r, c) => `How do you approach ${focus} when working as a ${r}${c ? ` at ${c}` : ''}?`,
    (focus, r, c) => `Can you walk me through your engineering process for ${focus}?`,
    (focus, r, c) => `What key technical trade-offs and considerations arise when ${focus}?`,
    (focus, r, c) => `In production environments, what industry best practices do you follow for ${focus}?`,
    (focus, r, c) => `Explain how you would handle ${focus} on a modern software development team.`,
    (focus, r, c) => `From an architectural perspective, what strategy do you adopt for ${focus}?`,
    (focus, r, c) => `What common pitfalls have you encountered regarding ${focus}, and how do you prevent them?`,
    (focus, r, c) => `Describe a concrete technical scenario where ${focus} was critical to application reliability.`
  ];

  let pIdx = 0;
  while (selected.length < safeCount && pIdx < 300) {
    const focusItem = difficultyAspects[pIdx % difficultyAspects.length];
    const tmpl = questionTemplates[pIdx % questionTemplates.length];
    pIdx++;
    const dynQuestion = tmpl(focusItem, role, company);

    if (!seenInThisSession.includes(dynQuestion) && !isSemanticDuplicate(dynQuestion, seenInThisSession, 0.65)) {
      seenInThisSession.push(dynQuestion);
      selected.push({
        id: `q-dyn-${Date.now()}-${selected.length + 1}`,
        question: dynQuestion,
        category: targetDiff === 'Advanced' ? 'System Architecture' : (targetDiff === 'Intermediate' ? 'Practical Engineering' : 'Core Fundamentals'),
        type: 'practical',
        difficulty: targetDiff,
        expectedTopics: ['Best Practices', 'Trade-offs', 'Implementation Strategy', 'Verification'],
        hint: 'Start by clarifying requirements, outline your technical approach step-by-step, and discuss trade-offs.',
        modelAnswer: 'A comprehensive approach begins by defining requirements and constraints, adopting modular separation of concerns, analyzing algorithmic trade-offs, and establishing rigorous test coverage and monitoring.',
        sampleGoodAnswer: 'A comprehensive approach begins by defining requirements and constraints, adopting modular separation of concerns, analyzing algorithmic trade-offs, and establishing rigorous test coverage and monitoring.'
      });
    }
  }

  return selected.slice(0, safeCount);
}

/**
 * Objective Answer Evaluation Engine
 * Returns score / 10, positivePoints, missingConcepts, and modelAnswer.
 * Fair to beginners: Does NOT penalize a beginner for not having senior distributed architecture knowledge!
 */
function evaluateAnswer({
  question = '',
  answer = '',
  difficulty = 'Beginner',
  expectedTopics = [],
  modelAnswer = '',
  role = 'Software Engineer'
}) {
  const cleanAnswer = (answer || '').trim();
  const lowerAnswer = cleanAnswer.toLowerCase();
  const wordCount = cleanAnswer ? cleanAnswer.split(/\s+/).length : 0;
  // If difficulty is Adaptive, evaluate against the baseline difficulty (Beginner)
  const normDiff = difficulty === 'Adaptive' ? 'Beginner' : normalizeDifficulty(difficulty);

  // If answer is empty or trivial
  if (wordCount < 8 || lowerAnswer.includes('do not know') || lowerAnswer.includes("don't know")) {
    return {
      scoreOutOf10: 3.0,
      score: 30,
      positivePoints: ['Acknowledged the question honestly.'],
      missingConcepts: expectedTopics.length > 0 ? expectedTopics : ['Core concept explanation', 'Concrete details'],
      modelAnswer: modelAnswer || 'Provide a structured explanation with key concepts and practical context.',
      difficultyAdjustment: 'decrease',
      feedbackText: 'The response is too brief to evaluate technical depth. Review the model answer and missing concepts to strengthen understanding.'
    };
  }

  // Check expected topics coverage
  const matchedTopics = [];
  const missingTopics = [];

  for (const topic of expectedTopics) {
    const topicTokens = tokenizeAndNormalize(topic);
    const hasMatch = topicTokens.some(token => lowerAnswer.includes(token));
    if (hasMatch) {
      matchedTopics.push(topic);
    } else {
      missingTopics.push(topic);
    }
  }

  // Base scoring
  let score10 = 5.0;

  if (wordCount >= 15) score10 += 1.0;
  if (wordCount >= 30) score10 += 1.0;
  if (wordCount >= 60) score10 += 1.0;

  if (expectedTopics.length > 0) {
    const matchRatio = matchedTopics.length / expectedTopics.length;
    score10 += matchRatio * 2.0;
  } else {
    score10 += 1.0;
  }

  // Beginner Fairness:
  // Freshers & students explaining concepts clearly with >= 20 words receive encouraging, fair scores
  if (normDiff === 'Beginner') {
    if (wordCount >= 20) {
      score10 = Math.max(score10, 7.5);
    }
    if (wordCount >= 35) {
      score10 = Math.min(10.0, Math.max(score10, 8.5));
    }
  } else if (normDiff === 'Advanced') {
    if (wordCount < 35) score10 = Math.min(score10, 6.0);
  }

  // Clamp score to 1 decimal place
  score10 = Math.min(10.0, Math.max(2.0, Math.round(score10 * 10) / 10));
  const normalizedScore = Math.min(100, Math.max(20, Math.round(score10 * 10)));

  // Positive points
  const positivePoints = [];
  if (wordCount >= 25) positivePoints.push('Clearly articulated explanation with good conceptual flow.');
  if (matchedTopics.length > 0) {
    positivePoints.push(`Correctly identified key concepts: ${matchedTopics.slice(0, 3).join(', ')}.`);
  } else {
    positivePoints.push('Demonstrated solid foundational understanding of the core concept.');
  }

  // Missing concepts
  const missingConcepts = missingTopics.length > 0
    ? missingTopics
    : ['Mention edge cases and practical debugging considerations.'];

  // Adaptive difficulty adjustment suggestion
  let difficultyAdjustment = 'maintain';
  if (score10 >= 7.5) difficultyAdjustment = 'increase';
  else if (score10 <= 5.0) difficultyAdjustment = 'decrease';

  return {
    scoreOutOf10: score10,
    score: normalizedScore,
    positivePoints,
    missingConcepts,
    modelAnswer: modelAnswer || 'Provide a concise, structured answer starting with the high-level definition, following with practical trade-offs, and concluding with a concrete example.',
    difficultyAdjustment,
    feedbackText: score10 >= 7.5
      ? 'Strong, comprehensive response demonstrating solid domain comprehension.'
      : (score10 >= 6.0 ? 'Solid answer covering key points; expand further on trade-offs and edge cases.' : 'Fair attempt; review the model answer and missing concepts to strengthen understanding.')
  };
}

module.exports = {
  QUESTION_BANK,
  normalizeRole,
  normalizeDifficulty,
  calculateJaccardSimilarity,
  isSemanticDuplicate,
  generateQuestionsFromBank,
  evaluateAnswer
};
