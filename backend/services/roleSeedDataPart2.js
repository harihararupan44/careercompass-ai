/**
 * CareerCompass AI - Role Knowledge Base (Part 2)
 * Job Families:
 * - Computer Science and Data (8 Roles)
 * - Cloud and Infrastructure (8 Roles)
 */

const csDataRoles = [
  // ==========================================
  // COMPUTER SCIENCE AND DATA (8 Roles)
  // ==========================================
  {
    title: 'Data Analyst',
    jobFamily: 'Computer Science and Data',
    overview: 'Extracts, cleans, analyzes, and visualizes complex datasets to help stakeholders make data-driven business decisions using SQL, Python, and BI tools.',
    responsibilities: ['Write advanced SQL queries, window functions, and CTEs to extract business metrics', 'Build executive dashboards and reports using Tableau, Power BI, or Looker', 'Perform exploratory data analysis (EDA) and identify trends, outliers, and correlations', 'Communicate analytical findings clearly to business leaders and product teams'],
    requiredSkills: ['SQL (Advanced)', 'Python / R', 'Data Visualization (Power BI / Tableau)', 'Excel / Spreadsheets', 'Statistics & Hypothesis Testing', 'Git'],
    preferredSkills: ['Pandas / NumPy', 'Snowflake / BigQuery', 'dbt (data build tool)', 'A/B Testing Methodology'],
    coreFundamentals: ['Relational Data Modeling & Joins', 'Descriptive & Inferential Statistics', 'Probability Distributions & p-values', 'Data Cleaning & Handling Missing Values', 'Key Business Metrics (Churn, CAC, LTV, Retention)'],
    toolsAndTechnologies: ['PostgreSQL / MySQL', 'Tableau / Power BI', 'Jupyter Notebooks', 'Excel', 'Snowflake'],
    competencyLevels: {
      beginner: { description: 'Proficient in SQL joins, group by, filtering, Excel pivot tables, and creating basic charts in Power BI or Tableau.', expectations: ['Write multi-table SQL queries with aggregate functions', 'Build interactive dashboards in Power BI or Tableau', 'Calculate basic statistical metrics (mean, median, standard deviation)'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Advanced SQL window functions, statistical hypothesis testing (t-tests, chi-square), Python data wrangling with Pandas, and cohort analysis.', expectations: ['Design complex SQL queries with CTEs, window functions (RANK, LEAD, LAG)', 'Analyze A/B test experiment results with confidence intervals', 'Automate data extraction scripts with Python'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Statistical modeling, predictive analytics, defining organizational KPIs, enterprise data governance, and strategic executive communication.', expectations: ['Define company-wide data metrics and attribution models', 'Partner with executive leadership to influence business strategy', 'Lead analytics frameworks and mentor junior data analysts'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Advanced SQL Window Functions (ROW_NUMBER, DENSE_RANK, LEAD, LAG)', 'A/B Testing & Statistical Significance (p-values, Type I / Type II Errors)', 'Data Modeling (Star Schema vs Snowflake Schema)', 'Exploratory Data Analysis with Pandas', 'Translating Vague Business Requests into Quantitative Metrics'],
    sampleQuestions: [
      {
        question: 'Write a SQL query using window functions to identify the top 3 highest revenue-generating customers for each region in the last quarter.',
        difficulty: 'Intermediate',
        topic: 'SQL Window Functions',
        expectedPoints: ['Use DENSE_RANK() or ROW_NUMBER() partitioned by region', 'Order by total revenue descending within partition', 'Wrap in CTE or subquery to filter rank <= 3', 'Handle ties appropriately'],
        explanation: 'We calculate total revenue grouped by customer and region, then apply DENSE_RANK() OVER (PARTITION BY region ORDER BY sum_revenue DESC) as rank_val in a Common Table Expression (CTE). The outer query filters WHERE rank_val <= 3.',
        followUp: 'How does DENSE_RANK() differ from RANK() and ROW_NUMBER() when two customers share the identical revenue figure?'
      }
    ],
    codingPracticeAreas: ['SQL Query Writing', 'Pandas Data Wrangling', 'Matrix & Group Aggregations'],
    practicalProjects: [{ title: 'Customer Churn & Retention Analytics Dashboard', description: 'Interactive dashboard analyzing user cohort retention, churn predictors, and customer lifetime value (LTV) across product tiers.', suggestedTech: ['SQL', 'Python (Pandas)', 'Power BI / Tableau', 'PostgreSQL'], keyFeatures: ['Cohort retention curves', 'LTV calculation', 'Churn correlation analysis'] }],
    scenarioQuestions: ['A product manager notices that daily active users dropped 12% over the weekend. How would you systematically investigate the root cause?'],
    behavioralQuestions: ['Tell me about a time your data analysis contradicted a senior stakeholder intuition or expectation. How did you communicate your findings?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Advanced SQL Mastery', duration: 'Weeks 1-2', topics: ['Multi-table joins, subqueries, and CTEs', 'Window functions: ROW_NUMBER, RANK, DENSE_RANK, NTILE, LEAD/LAG', 'Query optimization and indexing fundamentals'], milestones: ['Solve 40 SQL practice challenges on LeetCode/HackerRank', 'Achieve 100% accuracy on window function syntax'] },
      { phase: 'Phase 2: Statistics & Business Intelligence', duration: 'Weeks 3-4', topics: ['Hypothesis testing, p-values, A/B testing methodology', 'Power BI / Tableau dashboard design best practices', 'Python data wrangling with Pandas and Seaborn'], milestones: ['Build a portfolio dashboard with real-world business KPIs', 'Conduct an end-to-end A/B test analysis in Python'] },
      { phase: 'Phase 3: Case Studies & Mock Interviews', duration: 'Weeks 5-6', topics: ['Root-cause analysis frameworks and metric trees', 'Data analyst mock interviews on CareerCompass AI'], milestones: ['Complete 5 data analyst mock interviews', 'Present an end-to-end business case study'] }
    ],
    relatedRoles: ['Business Intelligence Developer', 'Data Scientist', 'Data Engineer', 'Product Manager'],
    transferableSkills: ['Quantitative Analysis', 'Data Storytelling', 'SQL Mastery', 'Business Acumen'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Data Analytics', 'Behavioral']
  },
  {
    title: 'Data Engineer',
    jobFamily: 'Computer Science and Data',
    overview: 'Designs, builds, and maintains scalable data architectures, automated ETL/ELT pipelines, distributed data warehouses, and streaming infrastructure.',
    responsibilities: ['Build robust batch and real-time streaming data pipelines using Apache Spark and Kafka', 'Design and optimize data lakehouses (Snowflake, Databricks, BigQuery)', 'Orchestrate complex DAG workflows using Apache Airflow', 'Implement data quality testing, schema evolution, and governance policies'],
    requiredSkills: ['Python', 'SQL (Advanced)', 'Apache Spark / PySpark', 'Data Warehousing (Snowflake/BigQuery/Redshift)', 'Data Modeling', 'Git'],
    preferredSkills: ['Apache Kafka', 'Apache Airflow', 'dbt', 'Docker', 'AWS / Cloud Data Services (S3, Glue, EMR)', 'Scala / Java'],
    coreFundamentals: ['Data Warehousing Principles (Star Schema, Fact & Dimension Tables)', 'Distributed Computing & Partitioning (Spark RDDs/DataFrames)', 'Batch vs Stream Processing', 'Data Lakehouse Architecture (Delta Lake, Apache Iceberg)', 'Idempotency in Data Pipelines'],
    toolsAndTechnologies: ['Apache Spark', 'Snowflake', 'Apache Airflow', 'Kafka', 'dbt', 'PostgreSQL'],
    competencyLevels: {
      beginner: { description: 'Strong SQL and Python scripting, understanding relational schemas, building basic Airflow DAGs and loading data into warehouses.', expectations: ['Write complex SQL data transformations', 'Build basic ETL scripts in Python using Pandas and SQLAlchemy', 'Understand Star and Snowflake data schemas'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in PySpark distributed processing, designing automated Airflow pipelines, dbt modeling, and optimizing Snowflake/BigQuery partitioning.', expectations: ['Tune Spark jobs for partition skew and shuffle spills', 'Design idempotent daily ELT pipelines with Airflow and dbt', 'Implement streaming consumers with Kafka'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting petabyte-scale lakehouse platforms, real-time streaming topologies, data mesh governance, and automated cost optimization.', expectations: ['Architect real-time streaming lakehouses with Apache Iceberg/Delta Lake', 'Implement enterprise data governance and fine-grained lineage', 'Lead data engineering vision and mentor data teams'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Spark Distributed Architecture (Driver, Executors, Shuffling, Narrow vs Wide Dependencies)', 'Data Modeling (Star Schema, Slowly Changing Dimensions Type 1 & 2)', 'Batch vs Streaming Trade-offs (Lambda vs Kappa Architecture)', 'Airflow DAG Design & Idempotent Backfilling', 'Snowflake Architecture (Storage vs Compute Separation, Clustering Keys)'],
    sampleQuestions: [
      {
        question: 'Explain the difference between Narrow and Wide transformations in Apache Spark and how wide transformations cause shuffling.',
        difficulty: 'Intermediate',
        topic: 'Distributed Computing',
        expectedPoints: ['Narrow transformations (map, filter) do not require moving data across partitions', 'Wide transformations (groupBy, join) require shuffling data across nodes', 'Shuffling incurs heavy disk I/O, network serialization, and memory overhead', 'Avoid shuffle spills by salting skewed keys or using broadcast joins for small tables'],
        explanation: 'In Apache Spark, narrow transformations operate entirely within existing partitions without cross-node network transfer. Wide transformations require data from multiple partitions to be grouped or joined, triggering an expensive shuffle phase where data is serialized, sent over the network, and sorted on target executor nodes. Broadcast hash joins avoid wide shuffles when joining small lookup tables with large fact tables.',
        followUp: 'What is data skew in Spark and how do you resolve it using key salting?'
      }
    ],
    codingPracticeAreas: ['SQL Window Functions', 'Python String/Array Processing', 'Tree Traversal', 'Hash Maps'],
    practicalProjects: [{ title: 'Real-Time Financial Clickstream Lakehouse', description: 'Streaming data pipeline ingesting clickstream events via Kafka, transforming with PySpark Structured Streaming into Delta Lake, orchestrated with Airflow.', suggestedTech: ['Python', 'PySpark', 'Apache Kafka', 'Delta Lake', 'Apache Airflow'], keyFeatures: ['Streaming deduplication', 'Delta Lake ACID tables', 'Airflow SLA alerts'] }],
    scenarioQuestions: ['How would you backfill 3 years of historical data in an existing ETL pipeline without taking down live production reporting tables?'],
    behavioralQuestions: ['Tell me about a time an upstream data producer made an unannounced schema change that broke your downstream pipeline. How did you handle it?'],
    preparationRoadmap: [
      { phase: 'Phase 1: SQL & Data Modeling', duration: 'Weeks 1-2', topics: ['Advanced SQL and dimensional data modeling (Kimball methodology)', 'Slowly Changing Dimensions (SCD Type 1, 2, 3)', 'Data warehousing concepts (Snowflake, BigQuery)'], milestones: ['Design a complete star schema with fact and dimension tables', 'Solve 30 advanced SQL challenges'] },
      { phase: 'Phase 2: Distributed Computing & Orchestration', duration: 'Weeks 3-4', topics: ['Apache Spark / PySpark architecture, partitioning, and joins', 'Apache Airflow DAG design, operators, and backfilling', 'dbt data transformation models and tests'], milestones: ['Build and run a distributed PySpark ETL pipeline', 'Orchestrate multi-step DAG with Airflow and Docker'] },
      { phase: 'Phase 3: Streaming & Data Engineering System Design', duration: 'Weeks 5-6', topics: ['Kafka streaming semantics, partitioning, and consumer groups', 'Data Engineering System Design (Clickstream, Log Aggregation)', 'Data engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 data engineering mock interviews', 'Design an end-to-end petabyte-scale lakehouse architecture'] }
    ],
    relatedRoles: ['Data Scientist', 'Data Analyst', 'Cloud Engineer', 'Database Administrator'],
    transferableSkills: ['Distributed Computing', 'SQL & Data Modeling', 'Pipeline Orchestration', 'Cloud Data Services'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Data Scientist',
    jobFamily: 'Computer Science and Data',
    overview: 'Applies statistical modeling, machine learning, and exploratory data analysis to solve complex business problems, build predictive algorithms, and extract actionable insights.',
    responsibilities: ['Develop predictive machine learning models using Scikit-Learn, XGBoost, and LightGBM', 'Conduct exploratory data analysis, feature engineering, and statistical hypothesis tests', 'Design and analyze rigorous A/B experiments to measure product impact', 'Collaborate with software engineers to deploy models into production APIs'],
    requiredSkills: ['Python', 'SQL', 'Machine Learning (Scikit-learn, XGBoost)', 'Statistics & Probability', 'Pandas & NumPy', 'Data Visualization', 'Git'],
    preferredSkills: ['Deep Learning (PyTorch/TensorFlow)', 'Feature Stores', 'MLflow', 'Cloud ML (AWS SageMaker / GCP Vertex AI)', 'A/B Testing'],
    coreFundamentals: ['Bias-Variance Tradeoff & Regularization (L1/L2)', 'Supervised vs Unsupervised Algorithms', 'Model Evaluation Metrics (ROC-AUC, PR-AUC, F1, RMSE)', 'Feature Engineering & Imbalance Handling (SMOTE)', 'Hypothesis Testing & Central Limit Theorem'],
    toolsAndTechnologies: ['Jupyter Notebooks', 'Scikit-learn', 'PostgreSQL', 'Pandas', 'XGBoost', 'Git'],
    competencyLevels: {
      beginner: { description: 'Strong understanding of data manipulation with Pandas, basic ML algorithms (Linear/Logistic Regression, Decision Trees), and model evaluation.', expectations: ['Clean data and handle missing values appropriately', 'Train and evaluate baseline classification and regression models', 'Explain precision, recall, and ROC-AUC curves'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficiency in gradient boosting (XGBoost/LightGBM), advanced feature engineering, dealing with class imbalance, SHAP explainability, and A/B test design.', expectations: ['Tune model hyperparameters with cross-validation', 'Explain feature importance using SHAP and permutation importance', 'Design and analyze randomized controlled A/B experiments'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of production ML architectures, deep learning, causal inference, multi-armed bandits, and driving executive business impact with AI.', expectations: ['Design production recommendation and ranking algorithms', 'Implement causal inference models for observational studies', 'Lead data science initiatives and mentor analytics teams'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Bias-Variance Trade-off & Overfitting Prevention', 'Evaluation Metrics: ROC-AUC vs Precision-Recall Curve under Class Imbalance', 'Math behind Gradient Boosted Trees (XGBoost) vs Random Forest', 'A/B Testing Framework (Sample Size, Power, Minimum Detectable Effect)', 'Feature Engineering & Encoding Techniques'],
    sampleQuestions: [
      {
        question: 'When evaluating a fraud detection model where only 0.1% of transactions are fraudulent, why is Accuracy a misleading metric, and what metrics should you use instead?',
        difficulty: 'Beginner',
        topic: 'Model Evaluation',
        expectedPoints: ['A naive model predicting zero fraud achieves 99.9% accuracy while failing completely', 'Accuracy is dominated by the majority negative class', 'Use Precision-Recall AUC (PR-AUC), Recall at fixed False Positive Rate, and F1-score', 'Cost-sensitive matrix weighting false negatives much higher than false positives'],
        explanation: 'In highly imbalanced datasets like fraud detection, a trivial baseline model predicting all transactions as non-fraudulent scores 99.9% accuracy while catching zero fraudulent attempts. Instead, data scientists use Precision-Recall curves (PR-AUC), F1-score, and Confusion Matrices where False Negatives (missed fraud) are penalized severely according to business cost matrices.',
        followUp: 'How does SMOTE work to address class imbalance and when can it cause synthetic overfitting?'
      }
    ],
    codingPracticeAreas: ['Python Data Wrangling', 'SQL Querying', 'Array Manipulations', 'Statistical Algorithms'],
    practicalProjects: [{ title: 'Predictive Customer Churn & Lifetime Value Engine', description: 'End-to-end ML pipeline with automated feature engineering, XGBoost modeling, SHAP explainability, and FastAPI deployment.', suggestedTech: ['Python', 'Scikit-learn', 'XGBoost', 'FastAPI', 'SHAP'], keyFeatures: ['Handling class imbalance', 'SHAP feature contributions', 'FastAPI prediction endpoint'] }],
    scenarioQuestions: ['How would you detect and remediate data drift when an ML model accuracy drops 15% after six months in production?'],
    behavioralQuestions: ['Describe a time you translated an abstract business objective into a formal machine learning problem formulation.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Statistics & ML Foundations', duration: 'Weeks 1-2', topics: ['Probability distributions, hypothesis testing, and Central Limit Theorem', 'Supervised learning math: Linear/Logistic regression, Decision Trees, SVM', 'Model evaluation metrics: ROC-AUC, PR-AUC, F1-score, Confusion Matrix'], milestones: ['Implement logistic regression with gradient descent from scratch', 'Solve 25 statistical and SQL challenges'] },
      { phase: 'Phase 2: Advanced ML & Feature Engineering', duration: 'Weeks 3-4', topics: ['Ensemble methods: Random Forest, XGBoost, and LightGBM', 'Feature engineering, dimensionality reduction (PCA), and SHAP explainability', 'A/B testing methodology, sample sizing, and statistical power'], milestones: ['Build a competitive ML pipeline on Kaggle/real-world dataset', 'Deploy model predictions via FastAPI'] },
      { phase: 'Phase 3: Case Studies & Mock Interviews', duration: 'Weeks 5-6', topics: ['End-to-end ML case study interviews (Fraud, Churn, Recommendations)', 'Data science mock interviews on CareerCompass AI'], milestones: ['Complete 5 data science mock interview sessions', 'Present end-to-end ML case study with business ROI metrics'] }
    ],
    relatedRoles: ['Machine Learning Engineer', 'Data Analyst', 'Data Engineer', 'AI Engineer'],
    transferableSkills: ['Statistical Modeling', 'Machine Learning', 'Data Wrangling', 'A/B Experimentation'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Data Science Case Study', 'Behavioral']
  },
  {
    title: 'Machine Learning Engineer',
    jobFamily: 'Computer Science and Data',
    overview: 'Bridges data science and software engineering by designing, training, deploying, and maintaining scalable machine learning models in production environments.',
    responsibilities: ['Build and optimize scalable machine learning training and inference pipelines', 'Deploy models as low-latency microservice APIs using FastAPI, Triton, or TorchServe', 'Implement MLOps practices: experiment tracking (MLflow), data versioning (DVC), and CI/CD', 'Monitor production model drift, latency, throughput, and automated retraining triggers'],
    requiredSkills: ['Python', 'Machine Learning (Scikit-learn, XGBoost)', 'Deep Learning (PyTorch)', 'Docker', 'REST / gRPC APIs', 'Git', 'SQL'],
    preferredSkills: ['MLOps (MLflow, Kubeflow, DVC)', 'Model Optimization (ONNX, TensorRT, Quantization)', 'Kubernetes', 'Cloud ML (AWS SageMaker / GCP Vertex AI)', 'C++'],
    coreFundamentals: ['Deep Learning Architecture (CNNs, Transformers, Embeddings)', 'Model Deployment & Serving Paradigms', 'Quantization (INT8/FP16) & Model Pruning', 'Feature Stores & Pipeline Orchestration', 'Model Drift Detection (Data Drift vs Concept Drift)'],
    toolsAndTechnologies: ['PyTorch', 'Docker', 'MLflow', 'FastAPI', 'Kubernetes', 'PostgreSQL'],
    competencyLevels: {
      beginner: { description: 'Able to train models in PyTorch or Scikit-learn, package them into Docker containers, and serve predictions via FastAPI.', expectations: ['Train baseline neural networks in PyTorch', 'Containerize model inference using Docker', 'Build REST endpoints for model predictions'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in MLOps pipelines (MLflow), ONNX model optimization, batch vs real-time inference, and automated retraining triggers.', expectations: ['Optimize inference latency using ONNX Runtime or TensorRT', 'Set up automated training and evaluation pipelines', 'Implement model monitoring for latency and feature drift'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting distributed model training across multi-GPU clusters, large-scale feature stores, real-time embeddings, and sub-10ms inference.', expectations: ['Train large models using distributed data parallelism (DDP, DeepSpeed)', 'Architect enterprise MLOps platform on Kubernetes', 'Lead ML infrastructure strategy and performance engineering'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Model Serving Architecture (Batch vs Real-Time Streaming vs Embedded)', 'Model Quantization (FP32 to INT8) & ONNX Optimization', 'Distributed Training (Data Parallelism vs Model Parallelism)', 'Detecting & Mitigating Feature Drift and Concept Drift', 'Feature Stores (Offline vs Online Store Synchronization)'],
    sampleQuestions: [
      {
        question: 'Explain the difference between Data Drift and Concept Drift in a production machine learning system and how you detect each.',
        difficulty: 'Intermediate',
        topic: 'MLOps & Monitoring',
        expectedPoints: ['Data drift is change in input feature distribution P(X) while relationship P(Y|X) holds', 'Concept drift is change in the underlying statistical relationship between features and target P(Y|X)', 'Detect data drift using statistical tests (Kolmogorov-Smirnov, Population Stability Index)', 'Detect concept drift by monitoring degradation in true ground truth performance metrics'],
        explanation: 'Data drift occurs when input feature distributions shift over time (e.g. user demographics change), detected via statistical distance metrics like KS-tests or PSI without needing labels. Concept drift occurs when the fundamental relationship between features and targets changes (e.g. consumer purchasing habits shift post-pandemic), detected when ground-truth metrics like precision or accuracy drop even if input distributions appear stable.',
        followUp: 'How do you structure an automated retraining pipeline without risk of catastrophic model degradation?'
      }
    ],
    codingPracticeAreas: ['Python Vectorization (NumPy)', 'Arrays & Matrices', 'Hash Maps', 'Trees'],
    practicalProjects: [{ title: 'Low-Latency Vector Search & Recommendation API', description: 'Real-time embedding search service using PyTorch sentence-transformers, Qdrant vector database, and FastAPI with ONNX runtime.', suggestedTech: ['PyTorch', 'FastAPI', 'ONNX Runtime', 'Qdrant / Milvus', 'Docker'], keyFeatures: ['Sub-15ms vector lookup', 'ONNX quantization', 'Dockerized deployment'] }],
    scenarioQuestions: ['How would you reduce the latency of a deep learning model inference endpoint from 250ms to under 25ms to meet real-time SLA requirements?'],
    behavioralQuestions: ['Tell me about a challenging production outage caused by an ML model deployment. How did you diagnose and resolve the issue?'],
    preparationRoadmap: [
      { phase: 'Phase 1: PyTorch & Serving Core', duration: 'Weeks 1-2', topics: ['PyTorch tensor operations, custom datasets, and training loops', 'FastAPI model serving and request validation with Pydantic', 'Docker containerization of ML environments'], milestones: ['Deploy PyTorch model via Dockerized FastAPI endpoint', 'Solve 25 coding challenges in Python'] },
      { phase: 'Phase 2: MLOps & Optimization', duration: 'Weeks 3-4', topics: ['MLflow experiment tracking and model registry', 'Model optimization with ONNX Runtime and post-training quantization', 'Automated CI/CD pipelines for model validation'], milestones: ['Optimize model inference with ONNX and benchmark speedup', 'Set up automated model testing in GitHub Actions'] },
      { phase: 'Phase 3: Distributed ML & System Design', duration: 'Weeks 5-6', topics: ['Distributed training (DDP) and multi-GPU concepts', 'Machine Learning System Design (Search, Video Recommendations, Ad CTR)', 'ML Engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 ML engineer mock interviews', 'Design an end-to-end ML platform architecture on whiteboard'] }
    ],
    relatedRoles: ['AI Engineer', 'Data Scientist', 'Generative AI Engineer', 'Backend Developer'],
    transferableSkills: ['MLOps & Deployment', 'Deep Learning Engineering', 'API Optimization', 'Distributed Computing'],
    assessmentCategories: ['Technical', 'Problem Solving', 'ML System Design', 'Behavioral']
  },
  {
    title: 'AI Engineer',
    jobFamily: 'Computer Science and Data',
    overview: 'Builds intelligent applications by integrating, fine-tuning, and orchestrating state-of-the-art AI foundation models, vector databases, and multi-agent reasoning systems.',
    responsibilities: ['Integrate foundation AI models (OpenAI, Gemini, Anthropic, open-source Llama) into production software', 'Build Retrieval-Augmented Generation (RAG) architectures with semantic search', 'Fine-tune pre-trained models using LoRA/PEFT for domain-specific tasks', 'Implement evaluation frameworks to benchmark AI hallucination, accuracy, and safety'],
    requiredSkills: ['Python', 'LLM APIs & Prompt Engineering', 'Vector Databases (Pinecone/Chroma/Qdrant)', 'RAG Architectures', 'Git', 'REST APIs'],
    preferredSkills: ['LangChain / LlamaIndex', 'PEFT / LoRA Fine-Tuning', 'Hugging Face Transformers', 'FastAPI', 'Docker', 'Guardrails AI'],
    coreFundamentals: ['Transformer Architecture (Self-Attention & Context Windows)', 'Tokenization & Embedding Vectors', 'RAG (Chunking, Hybrid Search, Re-Ranking)', 'Prompt Engineering & Few-Shot Learning', 'LLM Hallucination Mitigation & Evaluation'],
    toolsAndTechnologies: ['Hugging Face', 'Qdrant / Pinecone', 'LangChain / LlamaIndex', 'FastAPI', 'Docker', 'Python'],
    competencyLevels: {
      beginner: { description: 'Able to integrate LLM APIs, write effective structured prompts, construct basic RAG pipelines, and parse JSON outputs.', expectations: ['Call LLM APIs with structured function calling', 'Build a basic document Q&A RAG pipeline using vector embeddings', 'Handle token limits and rate limits gracefully'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in advanced RAG (hybrid search, re-ranking, query expansion), agentic tool use, LoRA fine-tuning, and guardrails.', expectations: ['Implement hybrid dense+sparse vector search with Cross-Encoder re-ranking', 'Build multi-step agentic workflows with tool calling', 'Fine-tune models using LoRA / PEFT on custom datasets'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting enterprise generative AI platforms, local LLM quantization & serving (vLLM), multi-agent reasoning, and automated evaluation.', expectations: ['Deploy self-hosted open-source LLMs using vLLM and TensorRT-LLM', 'Design automated LLM-as-a-judge evaluation benchmark pipelines', 'Lead AI engineering strategy and safety governance'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['RAG Architecture (Chunking Strategies, Vector Embeddings, Re-Ranking)', 'Transformer Architecture & Self-Attention Mechanism', 'Fine-Tuning (Full vs LoRA / QLoRA) Trade-offs', 'Mitigating LLM Hallucinations & Guardrails', 'Vector Database Indexing (HNSW vs IVF-Flat)'],
    sampleQuestions: [
      {
        question: 'Explain how a Retrieval-Augmented Generation (RAG) system works and why naive RAG often fails without query re-ranking.',
        difficulty: 'Intermediate',
        topic: 'Generative AI Architecture',
        expectedPoints: ['Naive RAG chunks text, computes embeddings, and performs top-k cosine similarity search', 'Fails when queries lack semantic overlap or context is buried in the middle of long chunks', 'Advanced RAG adds query rewriting, hybrid search (BM25 + Dense), and Cross-Encoder re-ranking', 'Significantly boosts precision and prevents irrelevant context injection into LLM prompt'],
        explanation: 'In naive RAG, user queries are embedded and compared via cosine similarity against vector chunks in a database. However, semantic similarity does not guarantee relevance (e.g. negative statements). Advanced RAG introduces hybrid search combining keyword matching (BM25) with dense vectors, followed by a Cross-Encoder re-ranker that evaluates query-chunk relevance together before injecting top chunks into the LLM context.',
        followUp: 'How does Lost in the Middle affect LLM attention over long retrieved contexts?'
      }
    ],
    codingPracticeAreas: ['Vector Operations', 'Text Processing & Tokenization', 'Hash Maps', 'Graphs'],
    practicalProjects: [{ title: 'Autonomous Multi-Agent Research Assistant', description: 'Agentic application using LangGraph and vector search that searches technical docs, executes code verification, and drafts reports.', suggestedTech: ['Python', 'LangChain / LangGraph', 'Qdrant', 'FastAPI', 'OpenAI/Gemini'], keyFeatures: ['Tool execution', 'Human-in-the-loop review', 'Contextual citations'] }],
    scenarioQuestions: ['How would you design a RAG pipeline that handles complex PDF documents containing tables, multi-column layouts, and images?'],
    behavioralQuestions: ['Tell me about a time an AI model produced a hallucination in testing. How did you diagnose the prompt/retrieval flaw and fix it?'],
    preparationRoadmap: [
      { phase: 'Phase 1: LLM APIs & Vector Foundations', duration: 'Weeks 1-2', topics: ['Transformer attention basics, tokenizers, and embedding models', 'Vector databases (Pinecone, Chroma, Qdrant) and similarity metrics', 'Building baseline RAG pipelines and structured outputs'], milestones: ['Build a working RAG document search application', 'Implement function calling with JSON schemas'] },
      { phase: 'Phase 2: Advanced RAG & Agents', duration: 'Weeks 3-4', topics: ['Hybrid search (BM25 + Dense) and Cross-Encoder re-ranking', 'Agentic tool use and routing (LangChain / LlamaIndex / LangGraph)', 'Guardrails and hallucination evaluation frameworks (Ragas)'], milestones: ['Implement advanced RAG with hybrid search and re-ranking', 'Benchmark retrieval quality using Ragas'] },
      { phase: 'Phase 3: Fine-Tuning & AI System Design', duration: 'Weeks 5-6', topics: ['PEFT and LoRA fine-tuning with Hugging Face', 'Enterprise AI System Design (Enterprise Search, Code Assistant)', 'AI engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 AI engineer mock interviews', 'Design enterprise generative AI architecture with security guards'] }
    ],
    relatedRoles: ['Generative AI Engineer', 'Machine Learning Engineer', 'Software Engineer', 'Data Scientist'],
    transferableSkills: ['Foundation Model Integration', 'Semantic Search & RAG', 'Prompt Engineering', 'API Design'],
    assessmentCategories: ['Technical', 'Problem Solving', 'AI System Design', 'Behavioral']
  },
  {
    title: 'Generative AI Engineer',
    jobFamily: 'Computer Science and Data',
    overview: 'Specializes in generative modeling, Large Language Models (LLMs), multimodal AI, diffusion models, and production deployment of generative applications.',
    responsibilities: ['Design and deploy production Generative AI architectures and workflows', 'Fine-tune open-weight LLMs (Llama, Mistral) using LoRA, QLoRA, and DPO', 'Implement high-throughput inference serving using vLLM, TensorRT-LLM, or Ollama', 'Design multimodal generation pipelines (text-to-image, speech-to-text, vision-language models)'],
    requiredSkills: ['Python', 'Deep Learning (PyTorch)', 'LLM Architectures & Transformers', 'Hugging Face Ecosystem', 'Vector Databases', 'Git'],
    preferredSkills: ['vLLM / TensorRT-LLM', 'QLoRA & Alignment (RLHF / DPO)', 'Diffusion Models (Stable Diffusion)', 'LangChain / LlamaIndex', 'CUDA Basics'],
    coreFundamentals: ['Transformer Attention & FlashAttention', 'Quantization (GPTQ, AWQ, GGUF)', 'Preference Optimization (DPO vs RLHF)', 'Context Length Extension & RoPE Embeddings', 'Multimodal Architecture (Vision-Language Alignment)'],
    toolsAndTechnologies: ['PyTorch', 'Hugging Face', 'vLLM', 'Docker', 'FastAPI', 'Weights & Biases'],
    competencyLevels: {
      beginner: { description: 'Strong understanding of prompt engineering, calling LLM APIs, basic Hugging Face pipeline usage, and vector embedding retrieval.', expectations: ['Load and infer open models with Hugging Face transformers', 'Build RAG pipelines with chunking and embeddings', 'Implement structured output generation with instructor/pydantic'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in parameter-efficient fine-tuning (LoRA/QLoRA), model quantization, inference serving with vLLM, and agent workflows.', expectations: ['Fine-tune 7B/8B models using QLoRA on domain datasets', 'Deploy high-throughput inference with vLLM and PagedAttention', 'Build multimodal applications combining vision and text models'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of model pre-training, synthetic data generation, direct preference optimization (DPO), distributed training, and custom attention kernels.', expectations: ['Align models using DPO/RLHF for custom enterprise personas', 'Optimize GPU memory throughput with FlashAttention and KV cache management', 'Architect multi-tenant generative AI platforms handling millions of tokens/sec'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Attention Mechanism & FlashAttention Optimization', 'PagedAttention & Continuous Batching in vLLM', 'Quantization Techniques (AWQ, GPTQ, GGUF) & Memory Footprint Calculations', 'LoRA vs QLoRA Mechanics & Target Module Selection', 'Direct Preference Optimization (DPO) vs PPO/RLHF'],
    sampleQuestions: [
      {
        question: 'Explain how PagedAttention and continuous batching in vLLM overcome the memory bottlenecks of the KV cache during LLM generation.',
        difficulty: 'Advanced',
        topic: 'LLM Inference Optimization',
        expectedPoints: ['KV cache stores attention keys and values for preceding tokens to avoid recomputation', 'Traditional serving pre-allocates contiguous memory for maximum context length, wasting up to 80% RAM', 'PagedAttention partitions the KV cache into non-contiguous virtual pages similar to OS virtual memory', 'Eliminates internal and external memory fragmentation, enabling continuous batching and 2-4x higher throughput'],
        explanation: 'During autoregressive LLM generation, the Key-Value (KV) cache stores attention states for all past tokens. Standard frameworks allocate contiguous GPU memory based on the theoretical maximum sequence length, causing massive memory fragmentation. Inspired by OS virtual memory, PagedAttention breaks the KV cache into fixed-size pages stored non-contiguously in GPU RAM, eliminating fragmentation and enabling continuous batching with 2-4x throughput improvements.',
        followUp: 'How does KV cache quantization (FP8 or INT4) affect generation perplexity?'
      }
    ],
    codingPracticeAreas: ['Python Vectorization', 'Tokenization', 'Matrix Multiplications', 'Hash Maps'],
    practicalProjects: [{ title: 'Domain-Specialized Code Assistant with Fine-Tuned Llama', description: 'End-to-end generative AI assistant fine-tuned with QLoRA on company codebases, served via vLLM with streaming completions.', suggestedTech: ['PyTorch', 'Hugging Face TRL', 'vLLM', 'FastAPI', 'Docker'], keyFeatures: ['QLoRA fine-tuning', 'vLLM streaming server', 'Syntax-aware code completions'] }],
    scenarioQuestions: ['How would you calculate the GPU VRAM requirements to serve a 70B parameter model with 4k context length under 50 concurrent user requests?'],
    behavioralQuestions: ['Tell me about a time an AI model generated biased or undesirable outputs in user testing. How did you realign it?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Generative Models & PyTorch Core', duration: 'Weeks 1-2', topics: ['Transformer attention mechanism, Positional Encodings (RoPE)', 'Hugging Face Transformers and Tokenizers API', 'Vector embeddings and basic RAG pipeline integration'], milestones: ['Run local model inference with Hugging Face pipeline', 'Solve 25 data structure challenges in Python'] },
      { phase: 'Phase 2: Fine-Tuning & Quantization', duration: 'Weeks 3-4', topics: ['Parameter-Efficient Fine-Tuning (PEFT, LoRA, QLoRA)', 'Quantization standards: AWQ, GPTQ, GGUF, and 4-bit loading', 'Serving models with vLLM, PagedAttention, and Ollama'], milestones: ['Fine-tune an open-source model using QLoRA on custom dataset', 'Deploy model with vLLM and test token generation throughput'] },
      { phase: 'Phase 3: System Design & Alignment', duration: 'Weeks 5-6', topics: ['Model alignment with DPO (Direct Preference Optimization)', 'Generative AI System Design (Text-to-Image, Code Copilot, Multimodal Assistant)', 'Generative AI mock interviews on CareerCompass AI'], milestones: ['Complete 5 Generative AI mock interview sessions', 'Design high-throughput generative AI production architecture'] }
    ],
    relatedRoles: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'Software Engineer'],
    transferableSkills: ['Foundation Model Fine-Tuning', 'GPU Inference Serving', 'LLM Alignment', 'Deep Learning Architecture'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Generative AI System Design', 'Behavioral']
  },
  {
    title: 'Database Administrator',
    jobFamily: 'Computer Science and Data',
    overview: 'Installs, configures, optimizes, secures, and maintains enterprise relational and NoSQL database management systems ensuring 24/7 data availability and integrity.',
    responsibilities: ['Monitor database performance, query bottlenecks, lock contention, and index health', 'Plan and execute automated database backups, disaster recovery, and point-in-time restores', 'Configure database replication (Master-Replica, Multi-Master) and failover clusters', 'Enforce database security, user access permissions, encryption at rest, and audit logs'],
    requiredSkills: ['SQL (Advanced)', 'PostgreSQL / MySQL / Oracle', 'Database Indexing & Query Tuning', 'Backup & Disaster Recovery', 'Linux OS', 'Replication & High Availability'],
    preferredSkills: ['NoSQL (MongoDB/Cassandra)', 'Performance Tuning (pg_stat_statements/AWR)', 'Automation (Bash/Python/Ansible)', 'Cloud Databases (RDS/Aurora/CloudSQL)'],
    coreFundamentals: ['Relational Storage Engines (InnoDB, Postgres MVCC)', 'ACID Guarantees & Transaction Isolation Levels', 'Write-Ahead Logging (WAL) & Crash Recovery', 'B-Trees, Hash Indexes & Partitioning Schemes', 'High Availability & Split-Brain Mitigation'],
    toolsAndTechnologies: ['PostgreSQL', 'MySQL', 'pgAdmin / DBeaver', 'Linux', 'Bash', 'Prometheus / Grafana'],
    competencyLevels: {
      beginner: { description: 'Able to install database instances, create schemas, execute backups, write basic maintenance scripts, and analyze simple slow queries.', expectations: ['Execute full and incremental backups with pg_dump / mysqldump', 'Create users, assign roles, and grant permissions', 'Analyze query plans using EXPLAIN'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in index tuning, setting up streaming replication, connection pooling (PgBouncer), and handling database upgrades.', expectations: ['Configure read replicas and automated failover with Patroni', 'Tune buffer pools, work_mem, and shared_buffers', 'Resolve deadlocks and vacuum bloat in PostgreSQL'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of zero-downtime schema migrations for petabyte databases, multi-region active-active clusters, and disaster recovery drills.', expectations: ['Design zero-downtime sharding and table partition migrations', 'Architect cross-region disaster recovery with low RPO/RTO', 'Lead database security audits and compliance certification'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['PostgreSQL MVCC & Table Bloat vs MySQL Undo Logs', 'Transaction Isolation Levels (Read Committed, Repeatable Read, Serializable) & Anomalies', 'Write-Ahead Logging (WAL) & Point-In-Time Recovery (PITR)', 'Replication Topologies (Synchronous vs Asynchronous Trade-offs)', 'Database Partitioning (Range, List, Hash) & Sharding Strategies'],
    sampleQuestions: [
      {
        question: 'Explain how PostgreSQL Multi-Version Concurrency Control (MVCC) works and why table bloat occurs requiring VACUUM.',
        difficulty: 'Intermediate',
        topic: 'Database Internals',
        expectedPoints: ['PostgreSQL does not overwrite rows on UPDATE/DELETE; it marks old rows dead and inserts new versions', 'xmin and xmax transaction IDs determine row visibility for concurrent snapshots', 'Dead row versions occupy disk space until reclaimed', 'VACUUM scans and marks dead tuples as reusable space without locking tables'],
        explanation: 'Postgres uses MVCC so readers do not block writers and writers do not block readers. When an UPDATE occurs, Postgres writes a new tuple with a new xmin while tagging the old tuple xmax. Dead tuples remain on disk to satisfy concurrent open snapshots. Over time, tables and indexes accumulate dead rows (bloat). The VACUUM process scans pages and marks dead tuple space as reusable for future inserts.',
        followUp: 'What is transaction ID wraparound and how does autovacuum freeze prevent catastrophic data loss?'
      }
    ],
    codingPracticeAreas: ['SQL Query Optimization', 'Bash Scripting', 'Data Definition Operations'],
    practicalProjects: [{ title: 'High-Availability PostgreSQL Cluster with Automated Failover', description: 'Production-ready PostgreSQL cluster with streaming replication, PgBouncer connection pooling, and Patroni failover.', suggestedTech: ['PostgreSQL', 'Patroni', 'etcd', 'PgBouncer', 'Docker'], keyFeatures: ['Zero-data-loss failover', 'Connection pooling', 'Prometheus monitoring'] }],
    scenarioQuestions: ['A production database disk usage suddenly hits 96% at 2:00 AM due to runaway WAL logs. How would you diagnose and recover disk space safely?'],
    behavioralQuestions: ['Tell me about a high-stakes database upgrade or migration you performed. How did you prepare rollback plans?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Relational Architecture & Administration', duration: 'Weeks 1-2', topics: ['Storage engine architecture (Postgres MVCC vs MySQL InnoDB)', 'User management, permissions, and security hardening', 'Automated backups and Point-In-Time Recovery (PITR)'], milestones: ['Set up local PostgreSQL server and configure PITR', 'Solve 25 advanced SQL administration scenarios'] },
      { phase: 'Phase 2: Performance Tuning & Indexing', duration: 'Weeks 3-4', topics: ['Query profiling with EXPLAIN ANALYZE and buffer statistics', 'Index architectures (B-Tree, GIN, GiST, BRIN)', 'Connection pooling with PgBouncer and memory allocation tuning'], milestones: ['Optimize a slow query from 12 seconds to 50ms', 'Detect and resolve simulated table bloat with VACUUM'] },
      { phase: 'Phase 3: High Availability & Disaster Recovery', duration: 'Weeks 5-6', topics: ['Streaming replication, split-brain scenarios, and Patroni', 'Table partitioning and zero-downtime schema migrations', 'DBA mock interviews on CareerCompass AI'], milestones: ['Complete 5 DBA mock interview sessions', 'Simulate primary node crash and verify automated failover'] }
    ],
    relatedRoles: ['Data Engineer', 'Backend Developer', 'Site Reliability Engineer', 'Cloud Engineer'],
    transferableSkills: ['Database Internals', 'Disaster Recovery Planning', 'Performance Profiling', 'Linux Administration'],
    assessmentCategories: ['Technical', 'Problem Solving', 'System Design', 'Behavioral']
  },
  {
    title: 'Business Intelligence Developer',
    jobFamily: 'Computer Science and Data',
    overview: 'Transforms enterprise data into actionable visual insights, designing dimensional data models, ETL data marts, and interactive analytical reporting solutions.',
    responsibilities: ['Design and develop executive dashboards and reports using Power BI, Tableau, or Looker', 'Create dimensional data models (Star and Snowflake schemas) for business domains', 'Write complex SQL, DAX (Data Analysis Expressions), and Power Query M transformations', 'Partner with business stakeholders to translate strategic questions into automated KPI reports'],
    requiredSkills: ['SQL (Advanced)', 'Power BI or Tableau', 'DAX / Power Query or Tableau Calculations', 'Dimensional Data Modeling', 'Excel / Financial Modeling', 'Git'],
    preferredSkills: ['Python', 'Snowflake / BigQuery', 'dbt (data build tool)', 'SSIS / ETL Pipelines', 'SSAS Tabular Models'],
    coreFundamentals: ['Kimball Dimensional Modeling (Facts, Dimensions, Grain)', 'DAX Evaluation Context (Row Context vs Filter Context)', 'Star Schema vs Snowflake Schema Optimization', 'Data Warehouse Ingestion & Aggregation Layers', 'Executive Data Storytelling & Dashboard Ergonomics'],
    toolsAndTechnologies: ['Power BI Desktop', 'Tableau', 'SQL Server / PostgreSQL', 'Snowflake', 'Excel', 'Git'],
    competencyLevels: {
      beginner: { description: 'Able to build standard dashboards in Power BI or Tableau, write basic DAX/calculated fields, and query relational databases with SQL.', expectations: ['Create star schema data models in Power BI', 'Write basic DAX measures (CALCULATE, SUM, RELATED)', 'Build clear, interactive visualizations with drill-down filters'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in complex DAX time intelligence, filter context manipulation, Power Query M scripting, and row-level security (RLS).', expectations: ['Master DAX CALCULATE with complex filter modifications', 'Implement dynamic Row-Level Security (RLS) based on user roles', 'Optimize report performance and data model memory usage'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Enterprise BI architecture, tabular model optimization, composite models, defining corporate semantic layers, and executive KPI advisory.', expectations: ['Architect enterprise-wide BI semantic layers across diverse data sources', 'Optimize VertiPaq engine memory storage using DAX Studio', 'Lead corporate reporting governance and mentor BI developers'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['DAX Evaluation Context (Filter Context vs Row Context & Context Transition)', 'Star Schema Modeling vs 3NF Normalized Relational Design', 'Time Intelligence Calculations (YTD, QTD, YoY Growth in DAX/Tableau)', 'Performance Optimization in Power BI / Tableau (VertiPaq Engine)', 'Implementing Dynamic Row-Level Security (RLS)'],
    sampleQuestions: [
      {
        question: 'In Power BI DAX, explain the difference between Row Context and Filter Context and what happens during Context Transition.',
        difficulty: 'Intermediate',
        topic: 'DAX Architecture',
        expectedPoints: ['Row Context exists during iteration over rows (calculated columns, iterator functions like SUMX)', 'Filter Context filters the data model dynamically across relationships', 'CALCULATE triggers Context Transition, converting the current Row Context into an equivalent Filter Context', 'Crucial for writing reusable measures inside iteration functions'],
        explanation: 'Row Context exists when DAX iterates through rows one by one (e.g. calculated columns, SUMX), allowing access to individual column values on the active row without filtering other tables. Filter Context is the set of active filters applied across relationships by visuals and slicers. When CALCULATE is called inside a row context, it triggers Context Transition, converting the current row unique attributes into an active filter context.',
        followUp: 'Why does wrapping a measure in CALCULATE inside a calculated column produce different results than omitting it?'
      }
    ],
    codingPracticeAreas: ['SQL Query Writing', 'DAX Measures', 'Data Modeling Schema Design'],
    practicalProjects: [{ title: 'Enterprise Revenue & Sales Performance BI Suite', description: 'Complete Power BI solution with star schema data model, custom DAX time intelligence, dynamic RLS, and mobile layouts.', suggestedTech: ['Power BI', 'DAX', 'SQL Server / Snowflake', 'DAX Studio'], keyFeatures: ['YoY / MoM growth metrics', 'Dynamic row-level security', 'Optimized star schema'] }],
    scenarioQuestions: ['A Power BI dashboard takes 35 seconds to load for executive users. How would you systematically profile and optimize the report performance using DAX Studio?'],
    behavioralQuestions: ['Describe a scenario where two different department heads had conflicting definitions of a core company metric like "Active Customer". How did you reconcile them?'],
    preparationRoadmap: [
      { phase: 'Phase 1: SQL & Dimensional Modeling', duration: 'Weeks 1-2', topics: ['Advanced SQL for analytical aggregation', 'Kimball dimensional modeling: Star Schema, Conformed Dimensions, Grain', 'Data warehousing layers (Raw, Staging, Mart)'], milestones: ['Design a complete star schema for sales/revenue analysis', 'Solve 25 analytical SQL challenges'] },
      { phase: 'Phase 2: DAX & Dashboard Craft', duration: 'Weeks 3-4', topics: ['DAX evaluation contexts, CALCULATE, and Time Intelligence', 'Power Query M data transformation and cleansing', 'Dashboard ergonomics, visual hierarchy, and color palettes'], milestones: ['Build a portfolio dashboard with complex DAX measures', 'Implement dynamic Row-Level Security'] },
      { phase: 'Phase 3: Performance Tuning & Mock Interviews', duration: 'Weeks 5-6', topics: ['Report performance profiling with DAX Studio and VertiPaq Analyzer', 'BI developer mock interviews on CareerCompass AI'], milestones: ['Complete 5 BI mock interview sessions', 'Optimize a slow DAX measure to sub-second rendering'] }
    ],
    relatedRoles: ['Data Analyst', 'Data Engineer', 'Data Scientist', 'Product Manager'],
    transferableSkills: ['Data Modeling', 'DAX & SQL', 'Executive Data Visualization', 'Business KPI Definition'],
    assessmentCategories: ['Technical', 'Problem Solving', 'BI Case Study', 'Behavioral']
  },
  {
    title: 'AI / ML Engineer',
    slug: 'ai-ml-engineer',
    jobFamily: 'Computer Science and Data',
    overview: 'Develops, deploys, and optimizes scalable Artificial Intelligence and Machine Learning solutions, bridging statistical modeling with robust production software systems.',
    responsibilities: [
      'Design, train, and evaluate machine learning models (Supervised, Unsupervised, Deep Learning)',
      'Deploy models as low-latency microservices with Docker, FastAPI, and Triton Inference Server',
      'Build Retrieval-Augmented Generation (RAG) pipelines and LLM agentic tool workflows',
      'Monitor production model latency, throughput, feature drift, and automated retraining pipelines'
    ],
    requiredSkills: ['Python', 'Machine Learning', 'PyTorch / TensorFlow', 'Scikit-Learn', 'SQL', 'Docker', 'REST APIs', 'Git'],
    preferredSkills: ['MLOps (MLflow, Kubeflow)', 'Vector Databases (Qdrant, Pinecone)', 'FastAPI', 'Kubernetes', 'Cloud AI (AWS/GCP)', 'LLM Fine-Tuning'],
    coreFundamentals: ['Machine Learning Fundamentals (Bias-Variance, Overfitting, Loss Functions)', 'Deep Learning Architectures (CNNs, Transformers, Embeddings)', 'Model Deployment & Containerization', 'Data Preprocessing & Feature Engineering', 'Model Evaluation Metrics (Precision, Recall, F1, ROC-AUC)'],
    toolsAndTechnologies: ['Python', 'PyTorch', 'Scikit-learn', 'Docker', 'FastAPI', 'MLflow', 'PostgreSQL', 'Git'],
    competencyLevels: {
      beginner: {
        description: 'Command of basic Python ML libraries (NumPy, Pandas, Scikit-learn), linear/logistic regression, decision trees, and basic model evaluation.',
        expectations: ['Explain Supervised vs Unsupervised learning clearly', 'Train a baseline classifier with Scikit-learn', 'Calculate Precision, Recall, and F1-score', 'Containerize a basic inference script with Docker'],
        targetYOE: '0-2 YOE'
      },
      intermediate: {
        description: 'Proficiency in deep learning with PyTorch, model optimization, building REST APIs with FastAPI, vector search, and feature pipelines.',
        expectations: ['Train and fine-tune neural networks in PyTorch', 'Build FastAPI endpoints for real-time model inference', 'Set up experiment tracking with MLflow and data versioning', 'Implement vector search with embeddings'],
        targetYOE: '2-5 YOE'
      },
      advanced: {
        description: 'End-to-end ML platform architecture, distributed training across multi-GPU clusters, LLM serving with vLLM, and low-latency inference optimization.',
        expectations: ['Architect enterprise ML infrastructure on Kubernetes', 'Optimize inference latency using TensorRT and ONNX quantization', 'Design robust feature stores and automated drift remediation'],
        targetYOE: '5+ YOE'
      }
    },
    commonInterviewTopics: ['Overfitting vs Underfitting and Regularization (L1/L2)', 'Model Evaluation: Precision vs Recall Trade-off', 'Gradient Descent and Learning Rate Optimization', 'Feature Engineering & Handling Missing/Categorical Data', 'Deploying ML Models as Microservices'],
    sampleQuestions: [
      {
        question: 'Explain the difference between Supervised and Unsupervised Learning with a concrete real-world example of each.',
        difficulty: 'Beginner',
        topic: 'ML Fundamentals',
        expectedPoints: ['Supervised uses labeled training data with ground-truth targets (e.g. house price prediction, email spam detection)', 'Unsupervised discovers latent patterns or groupings in unlabeled data (e.g. customer segmentation with K-Means, anomaly detection)', 'Supervised has clear loss calculation against labels; unsupervised relies on cluster cohesion or reconstruction error'],
        explanation: 'In supervised learning, models learn mapping functions from input features to known target outputs using labeled historical data. In unsupervised learning, no target labels exist; algorithms uncover inherent structures, clusters, or dimensionality reductions.',
        followUp: 'What is Semi-Supervised Learning and when would you use it?'
      },
      {
        question: 'How do you prevent a machine learning model from overfitting to the training dataset?',
        difficulty: 'Easy',
        topic: 'Model Generalization',
        expectedPoints: ['Cross-validation (K-Fold)', 'Regularization techniques (L1 Lasso, L2 Ridge, Dropout in neural nets)', 'Gathering more training data or data augmentation', 'Early stopping during iterative training', 'Pruning decision trees or reducing model complexity'],
        explanation: 'Overfitting occurs when a model memorizes noise in the training set rather than generalizing. Mitigations include L1/L2 regularization to penalize large weights, dropout in neural networks, K-fold cross-validation, and early stopping.',
        followUp: 'What is the mathematical difference between L1 (Lasso) and L2 (Ridge) regularization regarding feature sparsity?'
      }
    ],
    codingPracticeAreas: ['Python Vectorization with NumPy', 'Data Wrangling with Pandas', 'Matrix Multiplication', 'K-Means Implementation'],
    practicalProjects: [{ title: 'End-to-End Real Estate Price Prediction & Serving API', description: 'Complete ML pipeline with Scikit-learn, cross-validation, SHAP explanations, and Dockerized FastAPI endpoint.', suggestedTech: ['Python', 'Scikit-learn', 'FastAPI', 'Docker', 'PostgreSQL'], keyFeatures: ['Automated pipeline', 'Dockerized serving', 'SHAP feature importance'] }],
    scenarioQuestions: ['How would you troubleshoot an ML model when inference latency suddenly spikes from 20ms to 400ms under high concurrency?'],
    behavioralQuestions: ['Describe a time you had to explain machine learning model results to non-technical stakeholders who were skeptical of AI.'],
    preparationRoadmap: [
      { phase: 'Phase 1: ML Math & Core Algorithms', duration: 'Weeks 1-2', topics: ['Linear algebra and multivariable calculus fundamentals', 'Supervised algorithms: Linear/Logistic regression, Trees, Random Forest', 'Evaluation metrics and cross-validation'], milestones: ['Implement linear regression with gradient descent from scratch', 'Train baseline classification pipeline'] },
      { phase: 'Phase 2: Deep Learning & Serving APIs', duration: 'Weeks 3-4', topics: ['PyTorch tensor operations and neural networks', 'FastAPI model serving and Docker containerization', 'Basic vector search and embeddings'], milestones: ['Deploy a PyTorch neural net inside a Docker container', 'Build an embedding similarity search endpoint'] },
      { phase: 'Phase 3: Production MLOps & Case Studies', duration: 'Weeks 5-6', topics: ['MLOps best practices: tracking, drift, CI/CD', 'AI / ML Engineer mock interview sessions on CareerCompass AI'], milestones: ['Complete 5 AI/ML mock interviews', 'Design an end-to-end ML production system'] }
    ],
    relatedRoles: ['Machine Learning Engineer', 'Data Scientist', 'AI Engineer', 'Data Engineer'],
    transferableSkills: ['Statistical Modeling', 'Python Programming', 'API Development', 'Data Analysis'],
    assessmentCategories: ['Technical', 'Problem Solving', 'ML System Design', 'Behavioral']
  }
];

module.exports = csDataRoles;
