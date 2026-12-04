const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.join(__dirname, '../.env') });

const User = require('../models/User');
const Profile = require('../models/Profile');
const Application = require('../models/Application');
const CompanyPlaybook = require('../models/CompanyPlaybook');
const HiredJourney = require('../models/HiredJourney');
const MockInterview = require('../models/MockInterview');

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;
    if (!mongoUri) {
      console.error('MONGO_URI is missing from environment.');
      return;
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri);
      console.log('Connected to MongoDB Atlas for CareerIQ Seeding...');
    }

    // 1. Get or create primary demo users
    let user = await User.findOne({ email: 'harihara.rupan@careeriq.ai' });
    if (!user) {
      user = await User.create({
        name: 'Harihara Rupan',
        email: 'harihara.rupan@careeriq.ai',
        password: 'Password123!',
        role: 'student'
      });
    }

    let alexUser = await User.findOne({ email: 'alex.rivera@university.edu' });
    if (!alexUser) {
      alexUser = await User.create({
        name: 'Alex Rivera',
        email: 'alex.rivera@university.edu',
        password: 'demo123',
        role: 'student'
      });
    }

    // 2. Seed Company Playbooks (Feature D)
    console.log('Seeding Company Playbooks...');
    await CompanyPlaybook.deleteMany({});
    await CompanyPlaybook.create([
      {
        company: 'Deloitte',
        role: 'Data Scientist',
        difficulty: 'Hard',
        experienceLevel: '0-3 YOE',
        overview: 'Deloitte focuses on applied machine learning, exploratory data analysis, business metric translation, SQL mastery, and executive stakeholder presentation.',
        techStack: ['Python', 'SQL', 'Scikit-learn', 'Power BI', 'AWS SageMaker', 'PySpark', 'Statistics', 'Pandas'],
        commonTopics: ['Python', 'SQL', 'Statistics', 'Machine Learning', 'Data Analysis', 'Case Studies'],
        questionPatterns: [
          'Complex SQL queries & window functions',
          'Python coding & data wrangling',
          'Machine learning fundamentals (Supervised/Unsupervised)',
          'Model evaluation metrics (ROC-AUC, Precision, Recall, F1)',
          'Hypothesis testing & applied statistics',
          'Business case questions & consultative data storytelling'
        ],
        requiredSkills: ['Python', 'SQL', 'Scikit-learn', 'Statistics', 'Data Analysis', 'Machine Learning', 'Power BI'],
        preparationRecommendations: [
          'Practice advanced SQL window functions (DENSE_RANK, LAG/LEAD, CTEs)',
          'Revise statistics, probability distributions, and A/B hypothesis testing',
          'Practice ML model evaluation, feature engineering, and dealing with class imbalance',
          'Complete case-study questions translating data insights to executive ROI'
        ],
        hiringProcess: [
          {
            roundNumber: 1,
            roundName: 'Online Assessment',
            roundType: 'OA',
            description: 'Quantitative aptitude, probability & statistics, and advanced SQL querying questions.',
            duration: '60 mins',
            commonTopics: ['SQL Window Functions', 'Hypothesis Testing', 'Probability Distributions', 'Linear Regression'],
            frequentQuestions: [
              'Write SQL window function to find top 3 revenue generating customer segments per quarter',
              'Calculate statistical significance and p-value for a multi-variant marketing conversion experiment'
            ],
            requiredSkills: ['Advanced SQL', 'Applied Statistics', 'Pandas'],
            preparationTips: ['Master DENSE_RANK, LAG/LEAD, and CTE queries in PostgreSQL.']
          },
          {
            roundNumber: 2,
            roundName: 'Technical Interview',
            roundType: 'Technical',
            description: 'Core Python data structures, ML algorithms, loss functions, and live coding exercises.',
            duration: '45 mins',
            commonTopics: ['Python Coding', 'Scikit-learn', 'XGBoost', 'Feature Engineering', 'Loss Functions'],
            frequentQuestions: [
              'Explain the bias-variance tradeoff when tuning XGBoost hyper-parameters',
              'Implement a custom k-fold cross validation split algorithm in pure Python'
            ],
            requiredSkills: ['Python', 'Scikit-learn', 'Algorithm Optimization'],
            preparationTips: ['Be ready to explain math behind decision trees and gradient boosting.']
          },
          {
            roundNumber: 3,
            roundName: 'Case Study / Data Science Round',
            roundType: 'Case Study',
            description: 'End-to-end case study on customer churn prediction, feature engineering, and model evaluation metrics.',
            duration: '60 mins',
            commonTopics: ['Feature Engineering', 'Handling Class Imbalance (SMOTE)', 'ROC-AUC vs Precision-Recall', 'SHAP values'],
            frequentQuestions: [
              'How do you address high data drift in production recommendation systems?',
              'Design an end-to-end churn prediction architecture for a telecom client'
            ],
            requiredSkills: ['Scikit-Learn', 'Feature Store', 'Model Explainability'],
            preparationTips: ['Always tie ML model metrics (F1-score, Recall) directly to business ROI.']
          },
          {
            roundNumber: 4,
            roundName: 'Behavioral / HR',
            roundType: 'Behavioral/HR',
            description: 'Client communication, consultative problem-solving, project management, and Deloitte culture.',
            duration: '45 mins',
            commonTopics: ['Client Delivery Under Pressure', 'Explaining Complex AI to Non-Technical Executives'],
            frequentQuestions: [
              'How do you explain the difference between correlation and causation to a client CFO?',
              'Describe a project where raw data was messy and incomplete. How did you proceed?'
            ],
            requiredSkills: ['Consultative Mindset', 'Communication', 'Business Acumen'],
            preparationTips: ['Practice executive summary storytelling with clear quantifiable deliverables.']
          }
        ],
        evaluationCriteria: ['Business Impact Translation', 'Statistical Foundation', 'Applied ML', 'Stakeholder Communication'],
        averageCompensation: '₹14 LPA - ₹24 LPA'
      },
      {
        company: 'Google',
        role: 'Full Stack Engineer',
        difficulty: 'Hard',
        experienceLevel: '2-5 YOE',
        overview: 'Google assesses deep problem solving, concurrent distributed architecture, clean TypeScript/React frontend design, Node.js backend scalability, and Googleyness & Leadership.',
        techStack: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'REST APIs', 'Databases', 'TypeScript', 'Distributed Systems', 'Go', 'Kubernetes'],
        commonTopics: [
          'Frontend (React, JavaScript, HTML/CSS)',
          'Backend (Node.js, REST APIs, Databases)',
          'Data Structures & Algorithms (DSA)',
          'System Design & Distributed Systems',
          'Googleyness & Behavioral Leadership'
        ],
        questionPatterns: [
          'Graph traversals, topological sort, and dynamic programming',
          'React component lifecycles, state management, and virtual DOM rendering',
          'RESTful API architecture & microservice communication',
          'Distributed cache invalidation & rate limiting design',
          'Googleyness, inclusive collaboration, and handling engineering trade-offs'
        ],
        requiredSkills: ['React', 'JavaScript', 'HTML/CSS', 'Node.js', 'REST APIs', 'Databases', 'DSA', 'System Design', 'TypeScript'],
        preparationRecommendations: [
          'Solve top 50 Google-tagged LeetCode DSA questions (focus on graphs & DP)',
          'Master React concurrent features, hooks, and browser performance profiling',
          'Design scalable backend services in Node.js with caching and rate limiting',
          'Prepare 4-5 STAR stories highlighting cross-team collaboration and Googleyness'
        ],
        hiringProcess: [
          {
            roundNumber: 1,
            roundName: 'Online Assessment',
            roundType: 'OA',
            description: '2 algorithmic questions (90 mins) focusing on graph traversals, topological sort, and dynamic programming.',
            duration: '90 mins',
            commonTopics: ['Graphs (DFS/BFS)', 'Binary Trees', 'Prefix Sums', 'Dynamic Programming'],
            frequentQuestions: [
              'Course Schedule / Dependency Resolution graph cycle detection',
              'Word Ladder shortest transformation path'
            ],
            requiredSkills: ['Data Structures & Algorithms', 'Time Complexity Optimization'],
            preparationTips: ['Solve top 50 Google tagged LeetCode questions.', 'Focus on clean modular code with edge case testing.']
          },
          {
            roundNumber: 2,
            roundName: 'Technical Interview (Frontend & DSA)',
            roundType: 'Technical',
            description: 'Live coding on Google Docs without autocomplete. Focus on problem formulation, React/JavaScript fundamentals, and unit testing.',
            duration: '45 mins',
            commonTopics: ['Heaps & Priority Queues', 'Sliding Window', 'React State Management', 'DOM Virtualization'],
            frequentQuestions: [
              'Design an LRU / LFU cache with constant time lookups and atomic evictions',
              'Implement a virtualized infinite scrolling list component in React with debounce'
            ],
            requiredSkills: ['React', 'JavaScript', 'Clean Code', 'Algorithm Analysis'],
            preparationTips: ['Speak thought process out loud before writing code.', 'Ask clarifying questions on constraints and data volumes.']
          },
          {
            roundNumber: 3,
            roundName: 'System Design & Backend Architecture',
            roundType: 'System Design',
            description: 'Design large scale distributed client-server applications with global CDN caching, rate limiting, and real-time streaming.',
            duration: '60 mins',
            commonTopics: ['Distributed Rate Limiter', 'Google Docs Collaborative Editor (OT/CRDT)', 'Node.js REST Services', 'PostgreSQL & Redis'],
            frequentQuestions: [
              'Design a distributed rate limiter supporting 100k requests/second across multiple regions',
              'Design a real-time collaborative document editor with offline sync'
            ],
            requiredSkills: ['Distributed Systems', 'Database Indexing', 'API Gateway', 'WebSockets', 'Node.js'],
            preparationTips: ['Structure your response: Requirements -> Back of envelope -> High level -> Deep dive bottlenecks.']
          },
          {
            roundNumber: 4,
            roundName: 'Behavioral / HR',
            roundType: 'Behavioral/HR',
            description: 'Cultural fit, navigating ambiguity, inclusive team leadership, and ethical tech decision making.',
            duration: '45 mins',
            commonTopics: ['Navigating Ambiguity', 'Constructive Disagreement', 'User First Mentality'],
            frequentQuestions: [
              'Tell me about a time you pushed back against a technical decision that compromised security',
              'How do you mentor junior engineers when deliverables are falling behind schedule?'
            ],
            requiredSkills: ['STAR Method', 'Leadership', 'Empathy', 'Data-driven Storytelling'],
            preparationTips: ['Prepare 4-5 STAR stories highlighting measurable impact and team enablement.']
          }
        ],
        evaluationCriteria: ['Algorithmic Rigor', 'System Design Trade-offs', 'Clean Architecture', 'Googleyness'],
        averageCompensation: '₹34 LPA - ₹52 LPA'
      },
      {
        company: 'Amazon',
        role: 'SDE-1',
        difficulty: 'Hard',
        experienceLevel: '0-2 YOE',
        overview: 'Amazon focuses on robust Data Structures & Algorithms, Object-Oriented Design (LLD), system design basics, and obsessive alignment with Amazon 16 Leadership Principles.',
        techStack: ['Java', 'C++', 'AWS (S3, DynamoDB, Lambda)', 'Spring Boot', 'Object-Oriented Design', 'SQL', 'REST APIs'],
        commonTopics: [
          'DSA (Arrays, Strings, Trees, Graphs, Dynamic Programming)',
          'Object-Oriented Design (SOLID principles & patterns)',
          'System Design Basics (Caching, Load Balancing, SQL vs NoSQL)',
          'Amazon 16 Leadership Principles / Behavioral'
        ],
        questionPatterns: [
          'Binary Tree serialization & BFS/DFS shortest path',
          'Low-Level Object Oriented Design (SOLID patterns)',
          'High concurrency threadpool management & caching',
          'Amazon 16 Leadership Principles STAR scenarios with quantifiable metrics'
        ],
        requiredSkills: ['Java', 'C++', 'Data Structures', 'Algorithms', 'System Design basics', 'AWS', 'Object-Oriented Design'],
        preparationRecommendations: [
          'Master Amazon-tagged questions on LeetCode with strict time constraints',
          'Practice Low-Level Object Oriented Design patterns (Factory, Strategy, State)',
          'Review System Design fundamentals: Caching, Load Balancers, DynamoDB partitioning',
          'Prepare 2 distinct metric-backed STAR stories for every Amazon Leadership Principle'
        ],
        hiringProcess: [
          {
            roundNumber: 1,
            roundName: 'Online Assessment',
            roundType: 'OA',
            description: '2 algorithmic questions (70 mins) + Amazon Work Style behavioral simulation.',
            duration: '90 mins',
            commonTopics: ['BFS / Shortest Path', 'Trees & Priority Queues', 'Dynamic Programming', 'Amazon Leadership Principles'],
            frequentQuestions: [
              'Amazon Warehouse package delivery optimization using Dijkstra algorithm',
              'Critical Connection in a Network (Tarjan Bridge Finding)'
            ],
            requiredSkills: ['Java/C++', 'Graph Algorithms', 'Leadership Principles'],
            preparationTips: ['Practice Amazon-tagged questions on LeetCode with strict time constraints.']
          },
          {
            roundNumber: 2,
            roundName: 'Technical Interview',
            roundType: 'Technical',
            description: 'Data Structures and Algorithms live problem solving with complexity analysis.',
            duration: '45 mins',
            commonTopics: ['Arrays', 'Strings', 'Binary Trees', 'Dynamic Programming'],
            frequentQuestions: [
              'Find median in a continuous data stream of package weights',
              'Serialize and deserialize a binary tree with duplicate keys'
            ],
            requiredSkills: ['Java/C++', 'DSA', 'Time & Space Complexity'],
            preparationTips: ['Explain time and space complexity before and after coding.']
          },
          {
            roundNumber: 3,
            roundName: 'Low-Level Design & System Design Basics',
            roundType: 'System Design',
            description: 'Design extensible, scalable object models applying SOLID principles and Design Patterns.',
            duration: '60 mins',
            commonTopics: ['Factory & Strategy Pattern', 'Parking Lot System', 'Amazon Locker Delivery Service', 'Caching Basics'],
            frequentQuestions: [
              'Design an Amazon Locker System with reservation timeouts and code generation',
              'Design an In-Memory File System with permission management'
            ],
            requiredSkills: ['SOLID Principles', 'Design Patterns', 'Concurrency handling'],
            preparationTips: ['Write extensible classes and interfaces with clear separation of concerns.']
          },
          {
            roundNumber: 4,
            roundName: 'Behavioral / HR',
            roundType: 'Behavioral/HR',
            description: 'Rigorous behavioral assessment conducted by an independent Amazon Bar Raiser.',
            duration: '45 mins',
            commonTopics: ['Customer Obsession', 'Dive Deep', 'Deliver Results', 'Ownership'],
            frequentQuestions: [
              'Tell me about a time you had a tight deadline and had to make technical trade-offs',
              'Give an example when you went above and beyond your assigned project responsibility'
            ],
            requiredSkills: ['16 Leadership Principles', 'STAR Stories with Quantifiable Data'],
            preparationTips: ['Have 2 distinct STAR stories with exact metrics prepared for every Leadership Principle.']
          }
        ],
        evaluationCriteria: ['16 Leadership Principles Alignment', 'Clean Code', 'LLD Patterns', 'Algorithmic Efficiency'],
        averageCompensation: '₹22 LPA - ₹36 LPA'
      }
    ]);

    // 3. Seed Hired Journeys (Feature H)
    console.log('Seeding Hired Journeys...');
    await HiredJourney.deleteMany({});
    await HiredJourney.create([
      {
        candidateName: 'Priya Sharma',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        company: 'Deloitte',
        role: 'Data Scientist',
        offerDate: 'September 2026',
        packageOffered: '₹18.5 LPA',
        experienceLevel: 'Fresher (2026 Grad)',
        startingBackground: 'B.Tech in Computer Science with baseline Python and statistics knowledge, but lacking production ML deployment skills.',
        skillsAtStart: ['Python', 'SQL (Basic)', 'NumPy', 'Pandas'],
        skillsLearned: ['Advanced SQL Window Functions', 'AWS SageMaker', 'XGBoost & LightGBM', 'Power BI Dashboarding', 'SHAP Model Explainability'],
        projectsBuilt: [
          {
            name: 'Customer Lifetime Value & Churn Predictor',
            description: 'End-to-end ML pipeline with automated feature engineering, reducing churn risk for e-commerce clients.',
            tech: ['Python', 'Scikit-learn', 'PostgreSQL', 'FastAPI'],
            impact: 'Achieved 89% ROC-AUC on class-imbalanced datasets with SHAP feature interpretability.'
          }
        ],
        interviewTimeline: '3 Weeks (4 Rounds: OA -> Tech -> ML Case Study -> Partner Interview)',
        criticalSuccessFactors: [
          'Mastered SQL window functions (ROW_NUMBER, DENSE_RANK, LEAD) which appeared extensively in Round 1.',
          'Built a portfolio project with real business metric KPIs rather than generic Kaggle toy datasets.',
          'Practiced STAR stories emphasizing consultative ROI and cross-functional team leadership on Career Pilot.'
        ],
        adviceForCandidates: 'Do not just memorize ML algorithms. Understand when to use which model and how to explain the business trade-offs clearly to non-technical partners.',
        likesCount: 38,
        isVerified: true
      },
      {
        candidateName: 'Aditya Varma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        company: 'Google',
        role: 'Full Stack Engineer',
        offerDate: 'August 2026',
        packageOffered: '₹42 LPA',
        experienceLevel: '2.5 YOE',
        startingBackground: 'Frontend developer wanting to transition into high-scale full stack distributed engineering.',
        skillsAtStart: ['React', 'JavaScript', 'HTML/CSS', 'Basic Node.js'],
        skillsLearned: ['Distributed Systems Architecture', 'Go (Golang)', 'Redis & Cache-Aside Patterns', 'PostgreSQL Query Optimization', 'Kubernetes'],
        projectsBuilt: [
          {
            name: 'Distributed Event-Driven Task Queue',
            description: 'High-throughput async job processor supporting at-least-once delivery with exponential backoff retries.',
            tech: ['Go', 'Redis', 'PostgreSQL', 'Docker'],
            impact: 'Handled 50k jobs/sec with sub-10ms Redis scheduling latency.'
          }
        ],
        interviewTimeline: '5 Weeks (1 OA + 2 Technical Coding + 1 System Design + 1 Googleyness)',
        criticalSuccessFactors: [
          'Consistent mock interview practice on Career Pilot to build calm technical communication under time pressure.',
          'Strong emphasis on writing modular, testable code without relying on IDE autocomplete.'
        ],
        adviceForCandidates: 'Ask deep clarifying questions before jumping into code. Google interviewers want to see how you collaborate as an engineering peer.',
        likesCount: 64,
        isVerified: true
      },
      {
        candidateName: 'Ananya Deshmukh',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        company: 'Amazon',
        role: 'SDE-1',
        offerDate: 'July 2026',
        packageOffered: '₹28 LPA',
        experienceLevel: '1 YOE',
        startingBackground: 'Junior backend developer with Java and REST API experience.',
        skillsAtStart: ['Java', 'Spring Boot', 'MySQL'],
        skillsLearned: ['AWS DynamoDB & S3', 'SOLID Object-Oriented Design', 'Concurrent Java Threadpools', 'Tarjan Graph Algorithms'],
        projectsBuilt: [
          {
            name: 'Scalable In-Memory Order Matching Engine',
            description: 'High-concurrency limit order book simulator with thread-safe execution and zero-loss audit log.',
            tech: ['Java 21', 'Spring Boot', 'AWS DynamoDB', 'Docker'],
            impact: 'Processed 15k limit orders/sec with threadpool lock-free data structures.'
          }
        ],
        interviewTimeline: '4 Weeks (OA -> Tech -> LLD Round -> Bar Raiser)',
        criticalSuccessFactors: [
          'Prepared structured STAR stories for all 16 Amazon Leadership Principles.',
          'Practiced Object-Oriented Design patterns (Strategy, Factory, State) until fluent.'
        ],
        adviceForCandidates: 'Never give vague answers in the Bar Raiser round. Have exact metrics (e.g. reduced latency by 35%, recovered 12 hours of downtime).',
        likesCount: 45,
        isVerified: true
      }
    ]);

    // 4. Seed Diverse Applications (Feature A - 8+ realistic applications)
    console.log('Seeding Applications for user:', user._id);
    await Application.deleteMany({ user: user._id });
    await Application.create([
      {
        user: user._id,
        company: 'Google',
        jobTitle: 'Senior Full Stack Engineer',
        status: 'Interview',
        matchScore: 92,
        location: 'Bengaluru, India',
        workMode: 'Hybrid',
        salaryMin: 3600000,
        salaryMax: 4800000,
        salaryCurrency: 'INR',
        appliedDate: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        followUpDate: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
        applicationUrl: 'https://careers.google.com/jobs/results/1284920',
        jdUrl: 'https://careers.google.com/jobs/results/1284920',
        jobDescription: 'Seeking an experienced Full Stack Engineer to architect high-throughput web applications using TypeScript, React, Go, and distributed caching.',
        notes: 'Passed initial screening with recruiter. Technical system design round scheduled for next week.'
      },
      {
        user: user._id,
        company: 'Deloitte',
        jobTitle: 'Data Scientist - AI & Analytics',
        status: 'Offer',
        matchScore: 88,
        location: 'Hyderabad, India',
        workMode: 'Hybrid',
        salaryMin: 1800000,
        salaryMax: 2200000,
        salaryCurrency: 'INR',
        appliedDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        followUpDate: null,
        applicationUrl: 'https://jobs.deloitte.com/job/data-scientist-ai',
        jdUrl: 'https://jobs.deloitte.com/job/data-scientist-ai',
        jobDescription: 'Looking for a Data Scientist to build predictive ML models, customer churn systems, and interactive dashboards using Python, SQL, Scikit-learn, and Power BI.',
        notes: 'Offer letter received! Base salary ₹19.5 LPA + performance bonus.'
      },
      {
        user: user._id,
        company: 'Amazon',
        jobTitle: 'SDE-1 (Software Development Engineer)',
        status: 'Screening',
        matchScore: 84,
        location: 'Hyderabad, India',
        workMode: 'On-site',
        salaryMin: 2200000,
        salaryMax: 3200000,
        salaryCurrency: 'INR',
        appliedDate: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000),
        followUpDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        applicationUrl: 'https://amazon.jobs/en/jobs/2849102',
        jdUrl: 'https://amazon.jobs/en/jobs/2849102',
        jobDescription: 'Build next-generation fulfillment systems using Java, AWS DynamoDB, Spring Boot, and distributed messaging queues.',
        notes: 'Submitted OA assessments 1 & 2. Awaiting recruiter confirmation for virtual onsite rounds.'
      }
    ]);

    // 5. Seed Mock Interview Progression History (Feature F - Attempt 1: 62% -> Attempt 2: 78%)
    console.log('Seeding Mock Interview Progress...');
    await MockInterview.deleteMany({ user: user._id });
    await MockInterview.create([
      {
        user: user._id,
        title: 'Full Stack Mock Interview - Attempt 1',
        company: 'Google',
        role: 'Full Stack Engineer',
        interviewType: 'Mixed',
        status: 'Completed',
        score: 62,
        startedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000),
        skillBreakdown: {
          'Technical & Algorithms': 65,
          'System Architecture': 54,
          'Communication & Clarity': 68,
          'Problem Formulation': 60
        },
        weaknesses: [
          'SQL query optimization & compound index planning',
          'Distributed system cache invalidation strategies'
        ],
        resolvedWeaknesses: []
      },
      {
        user: user._id,
        title: 'Full Stack Mock Interview - Attempt 2',
        company: 'Google',
        role: 'Full Stack Engineer',
        interviewType: 'Technical',
        status: 'Completed',
        score: 78,
        startedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 50 * 60 * 1000),
        skillBreakdown: {
          'Technical & Algorithms': 82,
          'System Architecture': 74,
          'Communication & Clarity': 80,
          'Problem Formulation': 76
        },
        weaknesses: [
          'Distributed system consistency models (Saga vs 2PC)'
        ],
        resolvedWeaknesses: [
          'SQL query optimization & compound index planning'
        ]
      }
    ]);

    // 6. Seed Community Users & Profiles (Feature 1: Explore People & Mentors)
    console.log('Seeding Community Users & Profiles...');
    const communitySeedData = [
      {
        name: 'Priya Sharma',
        email: 'priya.sharma@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
        college: 'PSG College of Technology',
        degree: 'B.Tech',
        branch: 'Computer Science & Engineering',
        graduationYear: 2025,
        location: 'Bengaluru, India',
        bio: 'Incoming Data Scientist @ Deloitte. Passionate about applied machine learning, statistical modeling, and predictive analytics.',
        skills: ['Python', 'SQL', 'Scikit-learn', 'Power BI', 'AWS SageMaker', 'Pandas', 'Statistics'],
        targetRole: 'Data Scientist',
        careerInterests: ['Machine Learning', 'Data Analytics', 'AI Solutions'],
        careerStatus: 'Placed',
        achievementSummary: 'Deloitte Offer Holder • Top 1% in Kaggle Analytics Track • 4x Hackathon Winner',
        placementStatus: 'Deloitte',
        openToGuidance: true,
        guidanceTopics: ['Data Science', 'Machine Learning', 'SQL Interviews', 'Deloitte Playbook', 'Resume Review'],
        guidanceBio: 'Happy to mentor aspiring Data Scientists on SQL query rounds, ML case studies, and behavioral prep.',
        guidanceExperience: '1+ years hands-on ML project experience and cleared Deloitte Data Science track.',
        profileVisibility: 'Public',
        github: 'https://github.com/priyasharma-ds',
        linkedin: 'https://linkedin.com/in/priyasharma-ds',
        projects: [
          {
            title: 'Customer Lifetime Value & Churn Predictor',
            description: 'End-to-end ML pipeline with automated feature engineering, reducing churn risk for e-commerce clients.',
            technologies: ['Python', 'Scikit-learn', 'PostgreSQL', 'FastAPI'],
            githubUrl: 'https://github.com/priyasharma-ds/churn-prediction'
          }
        ]
      },
      {
        name: 'Aditya Varma',
        email: 'aditya.varma@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
        college: 'BITS Pilani',
        degree: 'B.E.',
        branch: 'Computer Science',
        graduationYear: 2024,
        location: 'Hyderabad, India',
        bio: 'Full Stack Engineer @ Google. Focus on distributed microservices, React performance, and Go backend services.',
        skills: ['React', 'TypeScript', 'Node.js', 'Go', 'Redis', 'PostgreSQL', 'Docker', 'Kubernetes'],
        targetRole: 'Full Stack Engineer',
        careerInterests: ['Distributed Systems', 'Cloud Native', 'Web Performance'],
        careerStatus: 'Working',
        achievementSummary: 'Google SWE • 600+ LeetCode Solved • Open Source Contributor',
        placementStatus: 'Google',
        openToGuidance: true,
        guidanceTopics: ['Full Stack Architecture', 'Googleyness & System Design', 'React & Node.js', 'Coding Practice'],
        guidanceBio: 'Mentoring software engineers looking to break into Tier-1 product tech companies.',
        guidanceExperience: '2.5 years full stack engineering experience at scale.',
        profileVisibility: 'Public',
        github: 'https://github.com/adityavarma-dev',
        linkedin: 'https://linkedin.com/in/adityavarma-dev',
        projects: [
          {
            title: 'Distributed Event-Driven Task Queue',
            description: 'High-throughput async job processor supporting at-least-once delivery with exponential backoff retries.',
            technologies: ['Go', 'Redis', 'PostgreSQL', 'Docker'],
            githubUrl: 'https://github.com/adityavarma-dev/task-queue'
          }
        ]
      },
      {
        name: 'Ananya Deshmukh',
        email: 'ananya.deshmukh@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
        college: 'NIT Trichy',
        degree: 'B.Tech',
        branch: 'Information Technology',
        graduationYear: 2025,
        location: 'Chennai, India',
        bio: 'SDE-1 @ Amazon. Obsessed with clean code, Object-Oriented Design (LLD), and AWS infrastructure.',
        skills: ['Java', 'Spring Boot', 'AWS DynamoDB', 'Object-Oriented Design', 'SQL', 'Data Structures', 'Algorithms'],
        targetRole: 'Software Development Engineer',
        careerInterests: ['Backend Engineering', 'System Design', 'Cloud Solutions'],
        careerStatus: 'Placed',
        achievementSummary: 'Amazon SDE-1 Offer • Knight on LeetCode • Smart India Hackathon Winner',
        placementStatus: 'Amazon',
        openToGuidance: true,
        guidanceTopics: ['Amazon Leadership Principles', 'Low-Level Design (LLD)', 'Java & Spring Boot', 'DSA Strategy'],
        guidanceBio: 'Helping students master Amazon 16 Leadership Principles and LLD design patterns.',
        guidanceExperience: 'Cleared Amazon SDE-1 rounds (OA, Tech, LLD, Bar Raiser).',
        profileVisibility: 'Public',
        github: 'https://github.com/ananya-deshmukh',
        linkedin: 'https://linkedin.com/in/ananya-deshmukh',
        projects: [
          {
            title: 'Scalable In-Memory Order Matching Engine',
            description: 'High-concurrency limit order book simulator with thread-safe execution and zero-loss audit log.',
            technologies: ['Java 21', 'Spring Boot', 'AWS DynamoDB', 'Docker'],
            githubUrl: 'https://github.com/ananya-deshmukh/order-engine'
          }
        ]
      },
      {
        name: 'Aarav Patel',
        email: 'aarav.patel@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
        college: 'IIT Madras',
        degree: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: 2024,
        location: 'Bengaluru, India',
        bio: 'Backend Engineer @ Stripe. Building scalable financial infrastructure, payment gateways, and robust API endpoints.',
        skills: ['Java', 'Spring Boot', 'Kafka', 'AWS', 'Microservices', 'PostgreSQL', 'Docker'],
        targetRole: 'Backend Engineer',
        careerInterests: ['FinTech', 'High-Availability Systems', 'API Design'],
        careerStatus: 'Working',
        achievementSummary: 'Cleared 4 interview rounds at Stripe • Top 5% LeetCode Global',
        placementStatus: 'Stripe',
        openToGuidance: true,
        guidanceTopics: ['FinTech APIs', 'Distributed Messaging (Kafka)', 'System Design Primer', 'Backend Roadmaps'],
        guidanceBio: 'Ask me anything about backend architecture, Kafka pipelines, and technical round strategies.',
        guidanceExperience: '2+ years backend engineering in high-throughput payments.',
        profileVisibility: 'Public',
        github: 'https://github.com/aarav-patel',
        linkedin: 'https://linkedin.com/in/aarav-patel',
        projects: [
          {
            title: 'Distributed Event Bus & Ledger',
            description: 'High-throughput event bus handling 50k msgs/sec with Kafka, Go, and PostgreSQL.',
            technologies: ['Go', 'Kafka', 'PostgreSQL', 'Docker'],
            githubUrl: 'https://github.com/aarav-patel/event-bus'
          }
        ]
      },
      {
        name: 'Rohan Sharma',
        email: 'rohan.sharma@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
        college: 'Coimbatore Institute of Technology',
        degree: 'B.Tech',
        branch: 'Computer Science',
        graduationYear: 2026,
        location: 'Coimbatore, India',
        bio: 'Full Stack MERN Developer actively seeking summer internships. Love building production-grade web applications.',
        skills: ['JavaScript', 'Node.js', 'Express', 'MongoDB', 'React', 'Tailwind CSS', 'Git'],
        targetRole: 'Full Stack Developer',
        careerInterests: ['Web Development', 'MERN Stack', 'RESTful APIs'],
        careerStatus: 'Looking for Internship',
        achievementSummary: '5-star Coder on HackerRank • Built 4 production web applications',
        placementStatus: 'Open to Opportunities',
        openToGuidance: false,
        guidanceTopics: ['MERN Stack', 'Web Projects', 'Internship Prep'],
        profileVisibility: 'Public',
        github: 'https://github.com/rohan-sharma',
        linkedin: 'https://linkedin.com/in/rohan-sharma',
        projects: [
          {
            title: 'CollabFlow - Real-time Workspace',
            description: 'Collaborative task management board with WebSocket sync and drag-and-drop Kanban.',
            technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
            githubUrl: 'https://github.com/rohan-sharma/collabflow'
          }
        ]
      },
      {
        name: 'Sneha Reddy',
        email: 'sneha.reddy@careeriq.seed',
        password: 'Password123!',
        avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
        college: 'Amrita Vishwa Vidyapeetham',
        degree: 'B.Tech',
        branch: 'Artificial Intelligence and Data Science',
        graduationYear: 2026,
        location: 'Coimbatore, India',
        bio: 'AI & Data Science Student researching Computer Vision and NLP. Built autonomous drone tracking algorithms.',
        skills: ['Python', 'PyTorch', 'TensorFlow', 'OpenCV', 'Scikit-learn', 'Pandas', 'Flask'],
        targetRole: 'Machine Learning Engineer',
        careerInterests: ['Computer Vision', 'Deep Learning', 'Generative AI'],
        careerStatus: 'Looking for Full-Time',
        achievementSummary: 'Published IEEE Paper on Object Detection • Intel AI Hackathon 2nd Place',
        placementStatus: 'Open to Opportunities',
        openToGuidance: true,
        guidanceTopics: ['Computer Vision', 'PyTorch & Deep Learning', 'Research Papers', 'AI Portfolios'],
        guidanceBio: 'Available to help fellow students transition into Deep Learning and CV research projects.',
        guidanceExperience: 'AI Researcher with 2 published conference papers.',
        profileVisibility: 'Public',
        github: 'https://github.com/sneha-reddy',
        linkedin: 'https://linkedin.com/in/sneha-reddy',
        projects: [
          {
            title: 'VisionDrone Object Tracker',
            description: 'Real-time YOLOv8 object tracking system for drone aerial imagery at 45 FPS.',
            technologies: ['Python', 'PyTorch', 'OpenCV', 'YOLOv8'],
            githubUrl: 'https://github.com/sneha-reddy/visiondrone'
          }
        ]
      }
    ];

    for (const cData of communitySeedData) {
      let cUser = await User.findOne({ email: cData.email });
      if (!cUser) {
        cUser = await User.create({
          name: cData.name,
          email: cData.email,
          password: cData.password,
          role: 'student'
        });
      }

      await Profile.findOneAndUpdate(
        { user: cUser._id },
        {
          user: cUser._id,
          avatar: cData.avatar,
          college: cData.college,
          degree: cData.degree,
          branch: cData.branch,
          graduationYear: cData.graduationYear,
          location: cData.location,
          bio: cData.bio,
          skills: cData.skills,
          targetRole: cData.targetRole,
          careerInterests: cData.careerInterests,
          careerStatus: cData.careerStatus,
          achievementSummary: cData.achievementSummary,
          placementStatus: cData.placementStatus,
          openToGuidance: cData.openToGuidance,
          guidanceTopics: cData.guidanceTopics || [],
          guidanceBio: cData.guidanceBio || '',
          guidanceExperience: cData.guidanceExperience || '',
          profileVisibility: cData.profileVisibility,
          github: cData.github,
          linkedin: cData.linkedin,
          projects: cData.projects || []
        },
        { upsert: true, new: true }
      );
    }

    console.log('✅ CareerIQ Database Seeding Complete!');
  } catch (err) {
    console.error('Error seeding CareerIQ data:', err);
  }
};

if (require.main === module) {
  seedData().then(() => {
    console.log('Seeder script execution finished.');
    process.exit(0);
  });
}

module.exports = seedData;
