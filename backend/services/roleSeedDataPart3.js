/**
 * CareerCompass AI - Role Knowledge Base (Part 3)
 * Job Families:
 * - Cloud and Infrastructure (8 Roles)
 * - Testing and Specialized Engineering (8 Roles)
 * - Business and Product (6 Roles)
 */

const remainingRoles = [
  // ==========================================
  // CLOUD AND INFRASTRUCTURE (8 Roles)
  // ==========================================
  {
    title: 'DevOps Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Automates and streamlines the software development lifecycle, building robust CI/CD pipelines, container orchestration, infrastructure as code (IaC), and cloud deployments.',
    responsibilities: ['Build and maintain automated CI/CD pipelines (GitHub Actions, GitLab CI, Jenkins)', 'Provision and manage cloud infrastructure using Terraform and Ansible', 'Deploy and manage containerized workloads on Kubernetes clusters', 'Implement monitoring, alerting, and log aggregation with Prometheus, Grafana, and ELK'],
    requiredSkills: ['Linux Administration', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions / GitLab)', 'Terraform (IaC)', 'Cloud (AWS/Azure/GCP)', 'Git'],
    preferredSkills: ['Ansible', 'Python / Bash Scripting', 'Helm', 'Prometheus & Grafana', 'GitOps (ArgoCD)'],
    coreFundamentals: ['Infrastructure as Code (Declarative vs Imperative)', 'Containerization vs Virtualization', 'Networking (VPC, Subnets, DNS, Load Balancers)', 'CI/CD Automation Best Practices', 'Security & Secrets Management'],
    toolsAndTechnologies: ['Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'AWS / Azure', 'Prometheus / Grafana'],
    competencyLevels: {
      beginner: { description: 'Comfortable with Linux CLI, writing Dockerfiles, creating basic GitHub Actions CI workflows, and provisioning basic cloud resources.', expectations: ['Write multi-stage Dockerfiles', 'Create automated CI test pipelines', 'Configure cloud instances and security groups'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in Kubernetes manifest management, writing reusable Terraform modules, Helm packaging, and GitOps workflows.', expectations: ['Deploy stateful and stateless apps on Kubernetes', 'Write modular Terraform infrastructure', 'Implement automated canary and blue-green deployments'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting multi-region cloud platforms, Kubernetes cluster hardening, zero-trust infrastructure, and enterprise disaster recovery.', expectations: ['Architect global high-availability cloud platforms', 'Enforce policy as code with OPA/Gatekeeper', 'Drive organizational SRE and DevOps maturity'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Kubernetes Architecture (Control Plane vs Worker Nodes, Pod Lifecycle)', 'Docker Containerization & Multi-Stage Builds', 'Terraform State Management, Locking, and Drift Detection', 'CI/CD Deployment Strategies (Blue-Green, Canary, Rolling Updates)', 'Linux Networking, Namespaces, and Process Management'],
    sampleQuestions: [
      {
        question: 'Explain the difference between a Rolling Update, Blue-Green Deployment, and Canary Deployment in Kubernetes.',
        difficulty: 'Intermediate',
        topic: 'Deployment Strategies',
        expectedPoints: ['Rolling update replaces pods incrementally with zero downtime but runs mixed versions', 'Blue-Green provisions identical duplicate environment, switching router instantly with rapid rollback', 'Canary routes a small percentage of real user traffic (e.g. 5%) to new version to verify telemetry before full rollout', 'Canary minimizes blast radius of unexpected regressions'],
        explanation: 'A Rolling Update incrementally replaces old pods with new ones, avoiding downtime but meaning two versions temporarily run concurrently. A Blue-Green deployment maintains two full identical production environments; traffic cuts over completely via load balancer switch, providing instant rollback. A Canary deployment routes a tiny percentage (5-10%) of live traffic to the new version to monitor error rates and latency before gradually escalating traffic to 100%.',
        followUp: 'How does Argo Rollouts automate Canary traffic shifting with Prometheus metric analysis?'
      }
    ],
    codingPracticeAreas: ['Bash Shell Scripting', 'Python Automation', 'YAML / HCL Configuration'],
    practicalProjects: [{ title: 'Automated GitOps Kubernetes Deployment Pipeline', description: 'End-to-end GitOps pipeline using Terraform for AWS EKS provisioning, GitHub Actions for image builds, and ArgoCD for automated sync.', suggestedTech: ['Terraform', 'Kubernetes', 'ArgoCD', 'GitHub Actions', 'AWS EKS'], keyFeatures: ['Infrastructure as Code', 'GitOps automated sync', 'Prometheus alerting'] }],
    scenarioQuestions: ['A production deployment in Kubernetes is stuck in CrashLoopBackOff. Walk me through your step-by-step diagnostic workflow using kubectl.'],
    behavioralQuestions: ['Describe a time a deployment pipeline failed during a high-stakes production release. How did you coordinate the resolution?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Linux & Containers', duration: 'Weeks 1-2', topics: ['Linux system administration, permissions, and shell scripting', 'Docker multi-stage builds, networking, and volumes', 'Git branching strategies and GitHub Actions basics'], milestones: ['Write a multi-stage Dockerfile optimized to under 100MB', 'Set up automated CI testing pipeline'] },
      { phase: 'Phase 2: Kubernetes & Infrastructure as Code', duration: 'Weeks 3-4', topics: ['Kubernetes pods, deployments, services, and ingress', 'Terraform modules, state locking with S3/DynamoDB', 'Helm packaging and configuration management'], milestones: ['Deploy multi-tier application on Kubernetes', 'Provision cloud VPC and cluster using Terraform'] },
      { phase: 'Phase 3: GitOps, Monitoring & Mock Interviews', duration: 'Weeks 5-6', topics: ['ArgoCD GitOps, Prometheus metrics, and Grafana alerts', 'DevOps System Design and troubleshooting scenarios', 'DevOps mock interviews on CareerCompass AI'], milestones: ['Complete 5 DevOps mock interviews', 'Simulate disaster recovery failover drill'] }
    ],
    relatedRoles: ['Cloud Engineer', 'Site Reliability Engineer', 'Platform Engineer', 'System Administrator'],
    transferableSkills: ['Infrastructure Automation', 'Container Orchestration', 'CI/CD Pipelines', 'Cloud Architecture'],
    assessmentCategories: ['Technical', 'Problem Solving', 'DevOps System Design', 'Behavioral']
  },
  {
    title: 'Cloud Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Architects, migrates, optimizes, and manages cloud infrastructure and services on AWS, Azure, or GCP, ensuring high availability, cost efficiency, and security.',
    responsibilities: ['Architect scalable, fault-tolerant cloud solutions on AWS, Azure, or GCP', 'Configure cloud networking (VPCs, Subnets, Transit Gateways, Route 53)', 'Implement cloud security (IAM roles, Least Privilege, KMS encryption)', 'Optimize cloud infrastructure costs and utilize reserved instances and auto-scaling'],
    requiredSkills: ['Cloud Platforms (AWS / Azure / GCP)', 'Cloud Networking (VPC, Subnets, Gateways)', 'Identity & Access Management (IAM)', 'Linux OS', 'Terraform / CloudFormation', 'Git'],
    preferredSkills: ['Kubernetes / Managed K8s', 'Python / Bash Automation', 'Serverless (Lambda/Cloud Functions)', 'Cost Optimization (FinOps)', 'Database Services (RDS/Aurora)'],
    coreFundamentals: ['Cloud Shared Responsibility Model', 'High Availability across Availability Zones (AZs) & Regions', 'Cloud Security Principles (Least Privilege, Encryption at Rest & In-Transit)', 'Compute, Storage & Networking Primitives', 'Auto-Scaling & Load Balancing Architectures'],
    toolsAndTechnologies: ['AWS Console / CLI', 'Terraform', 'Docker', 'Linux', 'Git', 'CloudWatch'],
    competencyLevels: {
      beginner: { description: 'Able to provision VMs (EC2), manage S3 buckets, configure VPC networking, and assign basic IAM policies.', expectations: ['Configure secure VPCs with public and private subnets', 'Deploy scalable compute instances behind load balancers', 'Implement IAM roles following least privilege'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in multi-account cloud architecture, automated IaC with Terraform, serverless architectures, and disaster recovery.', expectations: ['Design multi-tier applications across multiple availability zones', 'Automate infrastructure provisioning with Terraform', 'Configure cross-region database replication and backup retention'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise landing zones, cloud governance, hybrid cloud connectivity (Direct Connect), FinOps cost optimization, and multi-cloud strategies.', expectations: ['Architect enterprise landing zones (AWS Organizations, Control Tower)', 'Implement hybrid cloud networking with Direct Connect / ExpressRoute', 'Lead cloud migration strategy and FinOps governance'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['VPC Architecture: Public Subnets vs Private Subnets & NAT Gateway Routing', 'IAM Roles vs Users & Least Privilege Best Practices', 'Storage Classes & Lifecycle Policies (S3 Standard, Glacier, Deep Archive)', 'Serverless vs Containerized Workloads Trade-offs', 'Disaster Recovery Strategies (Backup & Restore, Pilot Light, Warm Standby, Multi-Region Active-Active)'],
    sampleQuestions: [
      {
        question: 'Explain how you design a secure multi-tier web application architecture in AWS using public and private subnets across multiple availability zones.',
        difficulty: 'Intermediate',
        topic: 'Cloud Networking & Security',
        expectedPoints: ['Public subnets host Internet-facing Application Load Balancer with Internet Gateway', 'Private subnets host application compute instances (EC2/EKS) with NAT Gateway for outbound traffic', 'Isolated database subnets host multi-AZ RDS without direct internet access', 'Security groups act as stateful virtual firewalls restricting traffic between tiers'],
        explanation: 'In a secure AWS architecture, public subnets host the Application Load Balancer connected to an Internet Gateway. Application compute instances live in private subnets across at least two Availability Zones, routing outbound internet requests through a NAT Gateway in the public subnet. Database instances live in isolated private subnets with no internet route. Security groups strictly allow traffic only from the ALB security group to application instances, and from application instances to the database port.',
        followUp: 'How do VPC Endpoints allow private instances to access AWS services like S3 without traversing the public internet?'
      }
    ],
    codingPracticeAreas: ['Python (Boto3 SDK)', 'Bash Scripting', 'Terraform HCL'],
    practicalProjects: [{ title: 'Multi-AZ High Availability Web Infrastructure on AWS', description: 'Complete Terraform architecture provisioning VPC, multi-AZ Auto-Scaling EC2 web tier, Application Load Balancer, and Aurora PostgreSQL.', suggestedTech: ['AWS', 'Terraform', 'PostgreSQL', 'Bash'], keyFeatures: ['Multi-AZ redundancy', 'Automated auto-scaling triggers', 'KMS data encryption'] }],
    scenarioQuestions: ['A company cloud bill increased by 40% over two months. How would you audit cloud resource consumption and implement cost optimization?'],
    behavioralQuestions: ['Tell me about a time you had to balance an engineering team desire for speed with strict cloud security compliance.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Cloud Primitives & Networking', duration: 'Weeks 1-2', topics: ['AWS/Azure core services (Compute, Storage, Networking)', 'VPC design, CIDR blocks, Subnets, Routing Tables, and Gateways', 'IAM permissions, roles, and policy evaluation logic'], milestones: ['Provision a secure multi-tier VPC from scratch', 'Pass Cloud Practitioner / Solutions Architect Associate level practice exams'] },
      { phase: 'Phase 2: Scalability, Databases & IaC', duration: 'Weeks 3-4', topics: ['Auto-scaling groups, Load balancers, and CloudWatch metrics', 'Managed databases (RDS Multi-AZ, Aurora, DynamoDB)', 'Infrastructure as Code with Terraform modules'], milestones: ['Deploy complete multi-AZ infrastructure via Terraform', 'Automate cloud snapshots and backup retention'] },
      { phase: 'Phase 3: Cloud Architecture & Mock Interviews', duration: 'Weeks 5-6', topics: ['AWS Well-Architected Framework (Reliability, Security, Cost)', 'Cloud System Design (Streaming Video, SaaS Multi-Tenancy)', 'Cloud engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 cloud engineer mock interviews', 'Design enterprise disaster recovery architecture'] }
    ],
    relatedRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Solutions Architect', 'System Administrator'],
    transferableSkills: ['Cloud Infrastructure', 'Network Security', 'Cost Optimization (FinOps)', 'Infrastructure as Code'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Cloud System Design', 'Behavioral']
  },
  {
    title: 'Site Reliability Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Applies software engineering principles to infrastructure and operational problems, ensuring high availability, latency bounds, performance, and fault tolerance.',
    responsibilities: ['Define, monitor, and enforce Service Level Objectives (SLOs) and Error Budgets', 'Build automated self-healing systems and operational runbooks', 'Lead incident management, triage, and blameless post-mortem reviews', 'Eliminate operational toil through software automation and capacity planning'],
    requiredSkills: ['Linux System Internals', 'Software Development (Python/Go)', 'Kubernetes & Containers', 'Observability (Prometheus/Grafana/Datadog)', 'Incident Management & On-Call', 'Git'],
    preferredSkills: ['Distributed Systems Debugging', 'Chaos Engineering (Chaos Mesh)', 'eBPF Profiling', 'Terraform', 'Networking Protocols'],
    coreFundamentals: ['SLIs, SLOs, and Error Budgets (Google SRE Book)', 'Eliminating Operational Toil (< 50% time on ops)', 'Blameless Post-Mortem Philosophy', 'Distributed Tracing & The Four Golden Signals (Latency, Traffic, Errors, Saturation)', 'Cascading Failures & Circuit Breaking'],
    toolsAndTechnologies: ['Prometheus', 'Grafana', 'Kubernetes', 'Python / Go', 'Linux', 'Datadog / OpenTelemetry'],
    competencyLevels: {
      beginner: { description: 'Understands SRE principles, monitoring metrics, writing automation scripts in Python/Bash, and debugging service crashes.', expectations: ['Configure Prometheus metrics and Grafana alerts', 'Write automation scripts to eliminate repetitive tasks', 'Participate in incident triage under senior guidance'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in defining SLOs/SLIs, managing error budget burn rates, conducting blameless post-mortems, and debugging distributed latency.', expectations: ['Establish SLOs and automated alert thresholds for microservices', 'Lead live incident troubleshooting and author blameless post-mortems', 'Implement circuit breaking, rate limiting, and backoff algorithms'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise reliability architecture, chaos engineering experiments, capacity modeling, and driving cross-organization SRE culture.', expectations: ['Architect automated self-healing distributed platforms', 'Design multi-region disaster recovery and chaos drills', 'Set company-wide reliability standards and error budget policies'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['SLI vs SLO vs SLA & Managing Error Budgets', 'The Four Golden Signals of Monitoring (Latency, Traffic, Errors, Saturation)', 'Root-Cause Analysis of Cascading System Outages', 'Preventing Thundering Herd & Implementing Exponential Backoff with Jitter', 'Linux Performance Troubleshooting (top, vmstat, iostat, strace)'],
    sampleQuestions: [
      {
        question: 'Explain what an Error Budget is in SRE, and what actions an engineering organization should take when an error budget is exhausted.',
        difficulty: 'Intermediate',
        topic: 'SRE Principles',
        expectedPoints: ['Error budget is 100% minus the SLO (e.g., 99.9% SLO = 0.1% error budget)', 'Quantifies acceptable unreliability to balance innovation speed with stability', 'When exhausted, feature deployments are paused; engineering shifts focus entirely to reliability, bug fixes, and infrastructure resilience', 'Prevents finger-pointing between dev and ops teams'],
        explanation: 'An Error Budget represents the allowable margin of unreliability defined by an SLO (e.g. 99.9% uptime permits 43 minutes of downtime per month). It balances product velocity against platform stability. If an error budget is burned through due to instability, non-critical feature releases are halted, and team engineering capacity is redirected toward reliability fixes, technical debt reduction, and preventative automation.',
        followUp: 'How do you calculate multi-window multi-burn-rate alerts to detect fast vs slow error budget consumption?'
      }
    ],
    codingPracticeAreas: ['Python Scripting', 'Go Systems Programming', 'Concurrency & Locks', 'Algorithm Optimization'],
    practicalProjects: [{ title: 'Automated Microservice Canary & Chaos Testing Suite', description: 'Resilience engineering framework executing automated chaos tests (network latency, pod kills) while verifying Prometheus SLO metrics.', suggestedTech: ['Go / Python', 'Chaos Mesh', 'Prometheus', 'Kubernetes'], keyFeatures: ['Automated chaos injection', 'SLO burn-rate monitoring', 'Automated rollback'] }],
    scenarioQuestions: ['A critical service p99 latency spikes from 80ms to 4.2 seconds during peak traffic while CPU and RAM remain under 40%. How do you diagnose the bottleneck?'],
    behavioralQuestions: ['Describe a high-severity production outage where you served as Incident Commander. How did you coordinate triage and stakeholder communication?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Linux Internals & Observability', duration: 'Weeks 1-2', topics: ['Linux performance diagnostics (vmstat, iostat, perf, strace)', 'The Four Golden Signals: Latency, Traffic, Errors, Saturation', 'Prometheus PromQL queries and Grafana dashboard design'], milestones: ['Set up full Prometheus and Grafana monitoring stack', 'Solve 25 systems programming challenges in Go/Python'] },
      { phase: 'Phase 2: SRE Philosophy & Incident Management', duration: 'Weeks 3-4', topics: ['Google SRE book principles: SLOs, SLIs, SLAs, and Error Budgets', 'Blameless post-mortem authoring and incident triage workflows', 'Resilience patterns: Exponential backoff with jitter, Circuit breakers'], milestones: ['Write a formal blameless post-mortem document for simulated outage', 'Implement exponential backoff with full jitter in code'] },
      { phase: 'Phase 3: Reliability System Design & Mock Interviews', duration: 'Weeks 5-6', topics: ['SRE System Design (High Availability at 99.999%, Global DNS Routing)', 'SRE mock interviews on CareerCompass AI'], milestones: ['Complete 5 SRE mock interview sessions', 'Design high-availability architecture with automated failover'] }
    ],
    relatedRoles: ['DevOps Engineer', 'Platform Engineer', 'Cloud Engineer', 'Software Engineer'],
    transferableSkills: ['Observability & Telemetry', 'Incident Management', 'Distributed Systems Debugging', 'Systems Automation'],
    assessmentCategories: ['Technical', 'Problem Solving', 'SRE System Design', 'Behavioral']
  },
  {
    title: 'Platform Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Builds Internal Developer Platforms (IDPs), shared infrastructure toolchains, and developer portals that enable product engineering teams to ship software autonomously and safely.',
    responsibilities: ['Architect Internal Developer Platforms (IDPs) and self-service developer tooling', 'Standardize Kubernetes cluster provisioning, service meshes, and deployment templates', 'Reduce cognitive load for product teams through automated paved-road architectures', 'Manage shared platform infrastructure, security scanning, and developer CLI tools'],
    requiredSkills: ['Kubernetes', 'Go / Python', 'Terraform', 'Docker', 'Linux', 'CI/CD Automation', 'Git'],
    preferredSkills: ['Internal Developer Platforms (Backstage)', 'Service Mesh (Istio / Linkerd)', 'Crossplane', 'Helm', 'GitOps (ArgoCD)'],
    coreFundamentals: ['Platform as a Product Philosophy', 'Paved Road / Golden Paths Architecture', 'Reducing Developer Cognitive Load', 'Multi-Tenant Kubernetes Architecture', 'Software Delivery Performance (DORA Metrics)'],
    toolsAndTechnologies: ['Kubernetes', 'Backstage by Spotify', 'Terraform', 'Crossplane', 'Go', 'Docker'],
    competencyLevels: {
      beginner: { description: 'Able to build CI/CD pipelines, containerize applications, and maintain shared Kubernetes manifests.', expectations: ['Write modular Dockerfiles and Helm charts', 'Implement automated CI/CD deployment workflows', 'Support developers with platform troubleshooting'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in building self-service developer portals, automated cluster provisioning, and service mesh configurations.', expectations: ['Build custom developer portal plugins (e.g. Backstage)', 'Automate cloud infrastructure provisioning using Terraform and Crossplane', 'Implement automated security scanning in deployment pipelines'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Architecting enterprise-scale developer platforms, multi-cluster federation, policy enforcement, and optimizing engineering velocity.', expectations: ['Design enterprise Internal Developer Platforms serving 1,000+ engineers', 'Enforce compliance and governance with Open Policy Agent', 'Measure and improve DORA metrics across organization'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Internal Developer Platform (IDP) Architecture & Golden Paths', 'Multi-Tenancy in Kubernetes (Namespaces, ResourceQuotas, NetworkPolicies)', 'Crossplane vs Terraform for Infrastructure Automation', 'Measuring Platform Success (DORA Metrics, Developer NPS)', 'Service Mesh Architecture & Traffic Routing (Istio)'],
    sampleQuestions: [
      {
        question: 'Explain what a "Golden Path" or "Paved Road" is in Platform Engineering and how it balances developer autonomy with organizational standards.',
        difficulty: 'Intermediate',
        topic: 'Platform Engineering Principles',
        expectedPoints: ['Golden Path is an opinionated, supported, automated route to build and deploy software', 'Provides self-service templates with built-in security, monitoring, and CI/CD', 'Teams are free to deviate if justified, but accept maintenance responsibility', 'Eliminates repetitive boilerplate and reduces cognitive load'],
        explanation: 'A Golden Path is an officially supported, automated, and opinionated template for building and deploying software. It includes pre-configured CI/CD pipelines, infrastructure, security scans, and monitoring dashboards out of the box. Rather than mandating rigid restrictions, the platform team makes the Golden Path the easiest and fastest route to production, allowing engineers to ship features quickly while ensuring organizational compliance.',
        followUp: 'How do you measure adoption and developer friction on an Internal Developer Platform?'
      }
    ],
    codingPracticeAreas: ['Go Systems Programming', 'Python Automation', 'YAML / Helm Templating'],
    practicalProjects: [{ title: 'Self-Service Developer Portal with Spotify Backstage', description: 'Internal developer platform portal integrated with GitHub, Kubernetes, and automated Terraform service scaffolding.', suggestedTech: ['Backstage', 'React', 'Node.js', 'Kubernetes', 'Terraform'], keyFeatures: ['Self-service project generator', 'Service catalog', 'Kubernetes pod health dashboard'] }],
    scenarioQuestions: ['Product teams complain that provisioning a new microservice takes 3 weeks of manual ticket approvals across security, ops, and networking. How would you design a self-service platform solution?'],
    behavioralQuestions: ['Tell me about a time you gathered feedback from developer users to iterate on a platform tool that had low adoption.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Kubernetes & Infrastructure Automation', duration: 'Weeks 1-2', topics: ['Kubernetes architecture, CRDs, and controllers', 'Terraform reusable modules and state management', 'Container build automation with Docker and GitHub Actions'], milestones: ['Write a custom Kubernetes Helm chart', 'Solve 20 systems programming problems in Go'] },
      { phase: 'Phase 2: Developer Tooling & Self-Service', duration: 'Weeks 3-4', topics: ['Backstage developer portal architecture and plugins', 'Crossplane Kubernetes-native infrastructure provisioning', 'Multi-tenant cluster isolation (NetworkPolicies, ResourceQuotas)'], milestones: ['Deploy Backstage developer portal locally', 'Create self-service microservice scaffold template'] },
      { phase: 'Phase 3: Platform Architecture & Mock Interviews', duration: 'Weeks 5-6', topics: ['DORA metrics and developer productivity engineering', 'Platform Engineering system design', 'Platform engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 platform engineer mock interviews', 'Design enterprise-scale multi-tenant IDP architecture'] }
    ],
    relatedRoles: ['DevOps Engineer', 'Site Reliability Engineer', 'Cloud Engineer', 'Software Engineer'],
    transferableSkills: ['Platform Architecture', 'Developer Experience (DevEx)', 'Kubernetes Administration', 'Infrastructure Automation'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Platform System Design', 'Behavioral']
  },
  {
    title: 'Cybersecurity Analyst',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Monitors, investigates, and responds to security incidents, vulnerability assessments, and threat intelligence to protect enterprise networks, systems, and data assets.',
    responsibilities: ['Monitor security alerts and investigate suspicious activity in SIEM platforms (Splunk, Sentinel)', 'Perform vulnerability scanning, risk assessments, and patch prioritization', 'Conduct security incident response, threat containment, and digital forensics', 'Educate employees on cybersecurity hygiene and phishing prevention'],
    requiredSkills: ['Security Information & Event Management (SIEM)', 'Network Security (Firewalls, IDS/IPS)', 'Vulnerability Assessment (Nessus/Qualys)', 'Incident Response Lifecycle', 'TCP/IP & Packet Analysis (Wireshark)', 'Linux/Windows OS'],
    preferredSkills: ['Endpoint Detection & Response (EDR)', 'MITRE ATT&CK Framework', 'Python / Bash Scripting', 'Cloud Security (AWS/Azure)', 'Certifications (CompTIA Security+, CEH)'],
    coreFundamentals: ['CIA Triad (Confidentiality, Integrity, Availability)', 'Defense in Depth & Zero Trust Security Architecture', 'MITRE ATT&CK Matrix & Cyber Kill Chain', 'Network Protocols & Packet Inspection', 'Common Attack Vectors (Phishing, Ransomware, SQLi, XSS)'],
    toolsAndTechnologies: ['Splunk', 'Wireshark', 'Nessus', 'Microsoft Sentinel', 'CrowdStrike / Defender', 'Linux'],
    competencyLevels: {
      beginner: { description: 'Able to analyze SIEM alerts, inspect network packets in Wireshark, identify common vulnerabilities, and follow incident response playbooks.', expectations: ['Triage phishing emails and malware alerts', 'Analyze packet captures in Wireshark', 'Understand common CVEs and CVSS scoring'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in threat hunting, investigating multi-stage compromises using MITRE ATT&CK, writing SIEM detection rules, and digital forensics.', expectations: ['Write custom detection rules in Splunk / Sentinel', 'Perform forensic triage on compromised endpoints', 'Map adversary behaviors to the MITRE ATT&CK matrix'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of advanced threat intelligence, red/blue team exercises, security architecture hardening, regulatory compliance, and incident leadership.', expectations: ['Lead high-severity incident response and breach investigations', 'Design enterprise security monitoring and SOAR automation', 'Advise executive leadership on cyber risk and compliance'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Incident Response Phases (Preparation, Identification, Containment, Eradication, Recovery, Lessons Learned)', 'TCP 3-Way Handshake & Detecting Network Port Scans in Wireshark', 'MITRE ATT&CK Framework Application', 'Phishing Analysis & Email Header Inspection (SPF, DKIM, DMARC)', 'Symmetric vs Asymmetric Encryption & TLS Handshake'],
    sampleQuestions: [
      {
        question: 'Walk me through the NIST Incident Response lifecycle and how you would contain an active ransomware infection on an enterprise workstation.',
        difficulty: 'Intermediate',
        topic: 'Incident Response',
        expectedPoints: ['Six phases: Preparation, Detection & Analysis, Containment, Eradication, Recovery, Post-Incident Activity', 'Immediate short-term containment: isolate workstation from network (disconnect Ethernet/Wi-Fi or isolate via EDR)', 'Preserve volatile memory RAM before shutting down if forensics required', 'Identify root cause, purge persistence artifacts, restore clean backups, and document lessons learned'],
        explanation: 'The NIST lifecycle covers Preparation, Detection & Analysis, Containment, Eradication, Recovery, and Lessons Learned. For active ransomware, immediate containment requires isolating the infected machine from all network segments (via EDR isolation or disconnecting physical cables) to prevent lateral spread. Volatile RAM should be dumped for forensics if feasible. Eradication involves identifying the initial infection vector, revoking compromised credentials, and restoring clean verified backups rather than paying ransoms.',
        followUp: 'How do SPF, DKIM, and DMARC work together to prevent email spoofing?'
      }
    ],
    codingPracticeAreas: ['Python Security Scripting', 'Bash Log Parsing', 'Regex Log Pattern Extraction'],
    practicalProjects: [{ title: 'Home Lab SIEM & Threat Detection Environment', description: 'Virtual lab simulating adversary attacks (Hydra, Metasploit) monitored via Splunk with custom alerting rules and dashboard metrics.', suggestedTech: ['Splunk / Elastic SIEM', 'Snort / Suricata', 'Wireshark', 'Kali Linux', 'Ubuntu'], keyFeatures: ['Real-time alert rules', 'Attack packet inspection', 'Incident triage report'] }],
    scenarioQuestions: ['A SIEM alert triggers at 3:00 AM indicating that an administrative account authenticated from an IP address in Russia, followed immediately by 5GB of outbound data transfer. How do you triage this incident?'],
    behavioralQuestions: ['Describe how you explained a critical technical security risk to a non-technical department head who considered security protocols an inconvenience.'],
    preparationRoadmap: [
      { phase: 'Phase 1: Networking & Security Foundations', duration: 'Weeks 1-2', topics: ['TCP/IP protocols, ports, and packet analysis with Wireshark', 'CIA Triad, Defense in Depth, and encryption (AES, RSA, TLS)', 'Common vulnerabilities: OWASP Top 10, malware, and social engineering'], milestones: ['Analyze real malicious PCAP captures in Wireshark', 'Solve 25 security knowledge assessments'] },
      { phase: 'Phase 2: SIEM & Incident Response', duration: 'Weeks 3-4', topics: ['SIEM query languages (Splunk SPL / KQL)', 'NIST and SANS Incident Response lifecycles', 'MITRE ATT&CK framework and threat intelligence mapping'], milestones: ['Write custom detection queries in Splunk/Sentinel', 'Complete a full simulated malware incident report'] },
      { phase: 'Phase 3: Threat Hunting & Mock Interviews', duration: 'Weeks 5-6', topics: ['Endpoint detection and response (EDR) workflows', 'Security analyst technical and scenario mock interviews on CareerCompass AI'], milestones: ['Complete 5 cybersecurity mock interview sessions', 'Defend incident triage decision during live mock drill'] }
    ],
    relatedRoles: ['Security Engineer', 'Network Engineer', 'System Administrator', 'DevOps Engineer'],
    transferableSkills: ['Threat Triage & Incident Response', 'Packet Analysis', 'SIEM & Detection Engineering', 'Vulnerability Assessment'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Security Incident Case Study', 'Behavioral']
  },
  {
    title: 'Security Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Designs, implements, and maintains robust security systems, cryptography implementations, application security pipelines (AppSec), and cloud security controls.',
    responsibilities: ['Architect enterprise security systems, IAM policies, and cryptographic controls', 'Implement automated SAST, DAST, and dependency vulnerability scanning in CI/CD pipelines', 'Perform threat modeling (STRIDE) and security architecture reviews on new software features', 'Harden cloud infrastructure, container environments, and API gateways against cyber attacks'],
    requiredSkills: ['Application Security (OWASP Top 10)', 'Cloud Security (AWS/Azure)', 'Cryptography & PKI', 'Secure Coding & Code Review', 'CI/CD Security (SAST/DAST)', 'Python / Go', 'Git'],
    preferredSkills: ['Threat Modeling (STRIDE / DREAD)', 'Penetration Testing Tools (Burp Suite)', 'Container Security (Trivy, Falco)', 'OAuth2 / OIDC Standards', 'Terraform'],
    coreFundamentals: ['Threat Modeling & Attack Surface Reduction', 'Symmetric & Asymmetric Cryptography (Hashing, Signing, Envelopes)', 'Web & API Vulnerabilities (Injection, Broken Object Level Auth, SSRF)', 'Zero Trust Network Architecture', 'Identity & Federation (SAML, OIDC, OAuth2)'],
    toolsAndTechnologies: ['Burp Suite', 'Trivy / Snyk', 'AWS Security Hub', 'SonarQube', 'Python', 'Git'],
    competencyLevels: {
      beginner: { description: 'Understands OWASP Top 10 vulnerabilities, secure coding principles, basic cryptographic algorithms, and running automated scanners.', expectations: ['Identify OWASP vulnerabilities in code review', 'Configure automated security scanning in GitHub Actions', 'Explain the mechanics of symmetric vs asymmetric encryption'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in conducting threat modeling, hardening cloud infrastructure, securing OAuth2/OIDC flows, and triaging penetration testing findings.', expectations: ['Conduct STRIDE threat modeling on new service architectures', 'Remediate complex web vulnerabilities (SSRF, IDOR/BOLA)', 'Implement automated container and infrastructure scanning'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise zero-trust architecture, cryptographic key management, automated security guardrails, and compliance frameworks.', expectations: ['Architect enterprise PKI and hardware security module (HSM) integrations', 'Design automated policy-as-code guardrails for cloud platforms', 'Lead organizational security architecture and secure SDLC transformation'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Server-Side Request Forgery (SSRF) Prevention & Cloud Metadata Protection', 'OAuth2 & OIDC Grant Types (Authorization Code Flow with PKCE)', 'STRIDE Threat Modeling on Microservices Architecture', 'SQL Injection & Prepared Statements / ORM Escaping', 'TLS 1.3 Handshake & Perfect Forward Secrecy (PFS)'],
    sampleQuestions: [
      {
        question: 'Explain what a Server-Side Request Forgery (SSRF) attack is and how an attacker uses it to steal cloud credentials from the AWS Instance Metadata Service (IMDS).',
        difficulty: 'Intermediate',
        topic: 'Application Security',
        expectedPoints: ['SSRF occurs when a server fetches a remote URL provided by user input without validation', 'Attacker provides internal metadata address (http://169.254.169.254/)', 'IMDSv1 returns temporary IAM role credentials directly via simple GET request', 'Mitigated by disabling IMDSv1 and enforcing IMDSv2 (requires session token via PUT request), URL allow-listing, and egress firewalls'],
        explanation: 'SSRF happens when a vulnerable server accepts an unvalidated URL from a client and fetches it from the server privileged network context. In AWS, an attacker targets the link-local address 169.254.169.254 to extract temporary IAM credentials. Mitigations include enforcing IMDSv2 (which requires a stateful session token via a PUT request that SSRF attackers cannot easily forge), validating URLs against a strict allow-list, and blocking link-local outbound traffic.',
        followUp: 'How does Broken Object Level Authorization (BOLA) differ from traditional function-level access control?'
      }
    ],
    codingPracticeAreas: ['Python Security Scripting', 'Secure Coding Flaw Remediation', 'String Parsing'],
    practicalProjects: [{ title: 'Automated DevSecOps Pipeline with SAST & Container Scanning', description: 'CI/CD pipeline integrating Semgrep (SAST), Trivy (container scan), and OWASP ZAP (DAST) with automated GitHub pull request comments.', suggestedTech: ['GitHub Actions', 'Semgrep', 'Trivy', 'Docker', 'Python'], keyFeatures: ['Automated PR blocking', 'CVE severity classification', 'SARIF report generation'] }],
    scenarioQuestions: ['You are asked to review an architectural design for a new mobile banking app that allows users to upload profile pictures. What security risks do you identify and mitigate?'],
    behavioralQuestions: ['Tell me about a time you had to tell a product engineering team that their feature could not ship due to a severe security vulnerability.'],
    preparationRoadmap: [
      { phase: 'Phase 1: AppSec & OWASP Vulnerabilities', duration: 'Weeks 1-2', topics: ['OWASP Top 10 vulnerabilities (SQLi, XSS, CSRF, SSRF, IDOR)', 'Secure authentication: OAuth2, OIDC, JWT, and session management', 'Cryptography basics: Hashes, digital signatures, AES, RSA, and TLS'], milestones: ['Solve 30 web vulnerability labs on PortSwigger Web Security Academy', 'Remediate 5 intentional security vulnerabilities in code'] },
      { phase: 'Phase 2: Threat Modeling & DevSecOps', duration: 'Weeks 3-4', topics: ['STRIDE threat modeling methodology and data flow diagrams', 'DevSecOps automation: SAST, DAST, SCA, and container security', 'Cloud security controls (IAM, Security Groups, KMS encryption)'], milestones: ['Conduct a full STRIDE threat model on microservice design', 'Build an automated DevSecOps pipeline with GitHub Actions'] },
      { phase: 'Phase 3: Security Architecture & Mock Interviews', duration: 'Weeks 5-6', topics: ['Zero Trust architecture and cloud identity federation', 'Security engineering system design', 'Security engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 security engineer mock interview sessions', 'Design secure authentication and authorization architecture'] }
    ],
    relatedRoles: ['Cybersecurity Analyst', 'DevOps Engineer', 'Cloud Engineer', 'Software Engineer'],
    transferableSkills: ['Threat Modeling', 'Application Security (AppSec)', 'Cloud Security Hardening', 'Cryptographic Implementation'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Security System Design', 'Behavioral']
  },
  {
    title: 'Network Engineer',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Designs, implements, configures, and maintains enterprise networking infrastructure, including routers, switches, firewalls, VPNs, and software-defined networks (SDN).',
    responsibilities: ['Configure and optimize enterprise routers, switches, firewalls, and load balancers', 'Implement dynamic routing protocols (BGP, OSPF, EIGRP) across data centers and WANs', 'Design, monitor, and troubleshoot LAN, WAN, WLAN, and VPN network topologies', 'Analyze network traffic, packet captures, and throughput using Wireshark and SNMP'],
    requiredSkills: ['TCP/IP Networking', 'Routing Protocols (BGP, OSPF)', 'Switching (VLANs, STP, LACP)', 'Firewalls & VPNs', 'Subnetting & IP Addressing', 'Network Troubleshooting (Wireshark)'],
    preferredSkills: ['Cisco CCNA / CCNP', 'Network Automation (Python / Netmiko / Ansible)', 'Software-Defined Networking (SDN)', 'Cloud Networking (AWS Direct Connect / Azure ExpressRoute)'],
    coreFundamentals: ['OSI 7-Layer Model & TCP/IP Stack', 'IPv4 & IPv6 Subnetting & CIDR Calculations', 'Packet Flow & Routing Table Lookups', 'Spanning Tree Protocol (STP) & Loop Prevention', 'Network Address Translation (NAT) & Access Control Lists (ACLs)'],
    toolsAndTechnologies: ['Cisco IOS / Junos', 'Wireshark', 'Python (Netmiko/Napalm)', 'Ansible', 'Linux', 'GNS3 / Packet Tracer'],
    competencyLevels: {
      beginner: { description: 'Able to calculate subnets, configure VLANs, configure static routes, manage switch ports, and diagnose connectivity with ping/traceroute.', expectations: ['Calculate VLSM subnets quickly without calculators', 'Configure VLANs, trunk ports, and access lists on switches', 'Troubleshoot basic Layer 1-3 network connectivity issues'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in dynamic routing (OSPF, BGP), Spanning Tree tuning, IPsec VPN tunnels, firewall policy management, and Python network automation.', expectations: ['Configure multi-area OSPF and external BGP peering', 'Set up site-to-site IPsec VPN tunnels with IKEv2', 'Automate network configuration changes with Python scripts'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of global WAN architecture, MPLS, Software-Defined WAN (SD-WAN), data center spine-leaf fabrics (EVPN-VXLAN), and cloud interconnects.', expectations: ['Design BGP routing architectures with traffic engineering', 'Architect EVPN-VXLAN data center network fabrics', 'Lead enterprise network modernization and disaster recovery routing'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['TCP 3-Way Handshake & Connection Teardown (SYN, SYN-ACK, ACK, FIN, RST)', 'BGP Path Selection Attributes (Weight, Local Pref, AS Path, MED)', 'Spanning Tree Protocol (STP / RSTP) Operation & Root Bridge Election', 'Subnetting & VLSM Calculations Under Time Pressure', 'DNS Resolution Flow & ARP (Address Resolution Protocol) Mechanics'],
    sampleQuestions: [
      {
        question: 'Walk me through the exact packet flow and protocol handshakes that occur when a client machine enters https://www.google.com in a web browser on a local network.',
        difficulty: 'Intermediate',
        topic: 'Network Fundamentals',
        expectedPoints: ['Local DNS cache check, followed by recursive DNS query (UDP 53) via gateway', 'ARP resolution for default gateway MAC address if not in ARP cache', 'TCP 3-way handshake (SYN, SYN-ACK, ACK) over port 443 to Google IP', 'TLS handshake: Client Hello, Server Hello, Certificate verification, Key exchange', 'HTTP GET request transmitted inside encrypted TLS tunnel'],
        explanation: 'The browser first checks local DNS cache. If absent, it sends a UDP DNS request. To reach the local gateway, the host checks its ARP cache and sends an ARP broadcast if needed. After resolving the Google IP, the host initiates a TCP 3-way handshake (SYN -> SYN/ACK -> ACK) over port 443. Next, the TLS handshake negotiates cipher suites, validates Google digital certificate, and establishes symmetric session keys. Finally, the browser sends an HTTP GET request encrypted over the TLS session.',
        followUp: 'How does Path MTU Discovery (PMTUD) work and what happens when ICMP Type 3 Code 4 packets are blocked by a firewall?'
      }
    ],
    codingPracticeAreas: ['Python Network Automation', 'Subnetting Math', 'Log Parsing'],
    practicalProjects: [{ title: 'Automated Multi-Site BGP & OSPF Network Simulation', description: 'GNS3 virtual network environment with redundant BGP WAN peering, multi-area OSPF, and automated Python configuration auditing.', suggestedTech: ['Python', 'Netmiko', 'GNS3', 'Cisco IOS', 'Wireshark'], keyFeatures: ['Automated configuration backup', 'Failover testing', 'Packet inspection'] }],
    scenarioQuestions: ['Users in a branch office report that web browsing is extremely slow, and large file downloads fail mid-way, while ping tests show low latency. How do you diagnose MTU / MSS issues?'],
    behavioralQuestions: ['Describe how you managed a major network core router firmware upgrade during a tight weekend maintenance window.'],
    preparationRoadmap: [
      { phase: 'Phase 1: OSI Stack & Subnetting Rigor', duration: 'Weeks 1-2', topics: ['OSI 7 layers and TCP/IP protocol mechanics', 'IPv4 VLSM subnetting and CIDR calculation mastery', 'Switching fundamentals: VLANs, 802.1Q trunking, and Spanning Tree (STP)'], milestones: ['Complete 50 timed subnetting calculations', 'Build and configure multi-VLAN topology in Packet Tracer'] },
      { phase: 'Phase 2: Dynamic Routing & Security', duration: 'Weeks 3-4', topics: ['OSPF link-state routing and area design', 'BGP path attributes and autonomous system peering', 'Firewalls, NAT/PAT, and IPsec VPN tunnel configuration'], milestones: ['Configure multi-router OSPF and BGP peering lab', 'Establish working site-to-site IPsec VPN tunnel'] },
      { phase: 'Phase 3: Network Automation & Mock Interviews', duration: 'Weeks 5-6', topics: ['Python network automation with Netmiko and Paramiko', 'Network architecture design scenarios (Spine-Leaf, SD-WAN)', 'Network engineer mock interviews on CareerCompass AI'], milestones: ['Complete 5 network engineer mock interviews', 'Automate device configuration backup with Python script'] }
    ],
    relatedRoles: ['System Administrator', 'Security Engineer', 'Cloud Engineer', 'DevOps Engineer'],
    transferableSkills: ['Network Protocols (TCP/IP)', 'Routing & Switching', 'Network Security', 'Packet Diagnostics'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Network Architecture Design', 'Behavioral']
  },
  {
    title: 'System Administrator',
    jobFamily: 'Cloud and Infrastructure',
    overview: 'Manages, configures, and ensures the continuous uptime, security, and performance of enterprise server infrastructure, operating systems, and core IT services.',
    responsibilities: ['Install, configure, and maintain Linux and Windows Server operating environments', 'Manage user authentication, permissions, and directory services (Active Directory / LDAP)', 'Automate routine maintenance, patching, backups, and health checks with Bash and PowerShell', 'Troubleshoot server hardware, disk storage, memory bottlenecks, and network services'],
    requiredSkills: ['Linux Administration (RHEL/Ubuntu)', 'Windows Server & Active Directory', 'Bash / PowerShell Scripting', 'Virtualization (VMware/Hyper-V)', 'Network Services (DNS, DHCP, SSH)', 'Backup & Patch Management'],
    preferredSkills: ['Ansible Configuration Management', 'Cloud Basics (AWS/Azure)', 'Storage (SAN/NAS/RAID)', 'Monitoring (Zabbix/Nagios/Prometheus)'],
    coreFundamentals: ['Linux File Permissions, Users & Groups', 'Process Management & Systemd Services', 'Storage Management (LVM, RAID Levels, File Systems)', 'Directory Services & Group Policy Objects (GPO)', 'Network Configuration & Troubleshooting Tools'],
    toolsAndTechnologies: ['Ubuntu / RHEL', 'Windows Server', 'PowerShell / Bash', 'Ansible', 'VMware vSphere', 'Wireshark'],
    competencyLevels: {
      beginner: { description: 'Able to navigate Linux CLI, manage users, configure network adapters, install packages, and write basic administrative scripts.', expectations: ['Manage Linux file permissions and systemd services', 'Configure DNS, DHCP, and static IP settings', 'Execute server backups and restore files'], targetYOE: '0-2 YOE' },
      intermediate: { description: 'Proficient in Logical Volume Management (LVM), configuring Active Directory GPOs, Ansible configuration automation, and storage management.', expectations: ['Expand LVM disk partitions online without downtime', 'Automate multi-server configuration with Ansible playbooks', 'Troubleshoot high CPU/memory server load with system tools'], targetYOE: '2-5 YOE' },
      advanced: { description: 'Mastery of enterprise identity federation, automated disaster recovery, zero-downtime server clustering, and infrastructure hardening.', expectations: ['Architect enterprise Active Directory and hybrid Azure AD sync', 'Design multi-site server failover clusters and disaster recovery', 'Lead IT infrastructure security hardening and compliance audits'], targetYOE: '5+ YOE' }
    },
    commonInterviewTopics: ['Linux Boot Process (BIOS/UEFI -> Bootloader -> Kernel -> Systemd/Init)', 'Logical Volume Management (LVM: PV, VG, LV) Expansion', 'Troubleshooting High System Load Average vs CPU Utilization', 'Active Directory Architecture & Group Policy (GPO) Inheritance', 'RAID Levels (RAID 0, 1, 5, 10) Trade-offs'],
    sampleQuestions: [
      {
        question: 'Explain what a Linux Load Average represents (1, 5, 15 min numbers) and why load average can be high even when CPU utilization is near zero.',
        difficulty: 'Intermediate',
        topic: 'Operating Systems Diagnostics',
        expectedPoints: ['Load average measures average number of processes in RUNNING (R) or UNINTERRUPTIBLE SLEEP (D) states', 'On a 4-core machine, load of 4.0 indicates 100% ideal capacity', 'Load average includes processes blocked on disk I/O (D state)', 'High load with low CPU indicates disk I/O bottlenecks or slow NFS storage stalls'],
        explanation: 'Linux Load Average represents the average number of processes that are either actively running on CPU or waiting in an uninterruptible sleep state (task state D). Unlike pure CPU percentage, Linux load average includes processes blocked waiting for disk I/O or network responses. Consequently, a server with slow or hanging disk reads (e.g. failing hard drive or stalled NFS mount) will show a high load average even though the CPU is largely idle.',
        followUp: 'How do tools like vmstat, iostat, and pidstat help pinpoint whether the bottleneck is CPU or disk I/O?'
      }
    ],
    codingPracticeAreas: ['Bash Shell Scripting', 'PowerShell Administration', 'Regex File Parsing'],
    practicalProjects: [{ title: 'Automated Linux Server Provisioning & Hardening with Ansible', description: 'Ansible repository automating OS configuration, SSH hardening, firewall rules, automated patch scheduling, and Prometheus node exporter.', suggestedTech: ['Ansible', 'Ubuntu / RHEL', 'Bash', 'Linux Security'], keyFeatures: ['CIS benchmark hardening', 'Automated patching schedule', 'Node exporter monitoring'] }],
    scenarioQuestions: ['A production Linux server becomes unresponsive via SSH. How do you troubleshoot the server through out-of-band console access (iDRAC/iLO)?'],
    behavioralQuestions: ['Tell me about a time an essential enterprise server went down during business hours. How did you manage user communication and restoration?'],
    preparationRoadmap: [
      { phase: 'Phase 1: Linux & Windows Core Administration', duration: 'Weeks 1-2', topics: ['Linux filesystem hierarchy, permissions, and systemd services', 'User and group management, SSH configuration, and firewalls', 'Windows Server, Active Directory, and PowerShell basics'], milestones: ['Set up Linux and Windows virtual servers', 'Write 10 Bash and PowerShell administration scripts'] },
      { phase: 'Phase 2: Storage, Networking & Automation', duration: 'Weeks 3-4', topics: ['Logical Volume Management (LVM) and RAID configurations', 'Network troubleshooting (DNS, DHCP, netstat, ss, tcpdump)', 'Ansible configuration management and automated provisioning'], milestones: ['Perform online LVM partition expansion on a running server', 'Write Ansible playbook to configure web servers automatically'] },
      { phase: 'Phase 3: High Availability & Mock Interviews', duration: 'Weeks 5-6', topics: ['Server clustering, backup strategies, and disaster recovery', 'Systems Administrator technical and troubleshooting mock interviews on CareerCompass AI'], milestones: ['Complete 5 sysadmin mock interview sessions', 'Diagnose simulated server performance bottlenecks under time limit'] }
    ],
    relatedRoles: ['DevOps Engineer', 'Network Engineer', 'Security Engineer', 'Site Reliability Engineer'],
    transferableSkills: ['Operating Systems Management', 'Infrastructure Scripting', 'Server Troubleshooting', 'Storage & Backup Architecture'],
    assessmentCategories: ['Technical', 'Problem Solving', 'Systems Troubleshooting', 'Behavioral']
  }
];

module.exports = remainingRoles;
