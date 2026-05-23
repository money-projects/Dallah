import { Project, Experience, Skill, Education, Certification } from './types';

export const projectsData: Project[] = [
  {
    id: 'fagi-errands',
    name: 'Fagi Errands Unified API Infrastructure',
    role: 'Lead Infrastructure Engineer',
    description: 'A robust, highly resilient backend infrastructure powering a multi-interface logistics and errand-running ecosystem that syncs customer and rider mobile applications with 24/7/365 uptime operational vigilance.',
    highlights: [
      'Designed a Python-based API layer and executed weekly versioned API updates every Saturday to guarantee zero breaking changes and flawless backward compatibility.',
      'Schedules and manages nightly deployment windows (00:00–03:00) direct-to-app-store updates to maintain absolute platform stability.',
      'Saves overhead and optimizes cloud expenditure by refactoring backend processes and improving API routing.',
      'Operationalizes real-world DAST/SAST vulnerability audits into daily production patches (CVE mitigation, WAF fine-tuning).',
      'Configured extensive live telemetry alerts using PostgreSQL optimization log analytics with Prometheus and Grafana dashboards.'
    ],
    techStack: ['Python', 'Django', 'Docker', 'Kubernetes', 'Prometheus', 'Grafana', 'PostgreSQL', 'WAF/IAM'],
    metrics: [
      { label: 'Uptime', value: '99.98%', trend: 'stable' },
      { label: 'Avg Latency', value: '24ms', trend: 'down' },
      { label: 'Secure Pipelines', value: 'Active', trend: 'stable' }
    ],
    architectureType: 'fagi-api'
  },
  {
    id: 'blue-technology',
    name: 'Blue Technology E-Commerce Platform',
    role: 'Cloud-Full Stack Developer',
    deploymentUrl: 'https://bluetechnology-com.onrender.com/',
    description: 'A modern, high-throughput, serverless e-commerce solution engineered for sub-second page loads and seamless transactional delivery under high traffic spikes.',
    highlights: [
      'Architected the operational backend using modern AWS Lambda functions alongside Amazon AWS API Gateway, decoupling layers cleanly.',
      'Configured a custom automated CI/CD engine utilizing Docker container patterns and AWS CodePipeline, reducing launch execution speeds by 30%.',
      'Protected entire application modules via automated integration and e2e testing packages written in Jest and Cypress.',
      'Ensures elastic scaling from zero requests to high checkout volumes using Serverless specifications.'
    ],
    techStack: ['React', 'AWS Lambda', 'API Gateway', 'Docker', 'AWS CodePipeline', 'Jest', 'Cypress', 'DynamoDB'],
    metrics: [
      { label: 'Build Velocity', value: '+30% Faster', trend: 'up' },
      { label: 'Scaling Limit', value: 'Infinite (Serverless)', trend: 'stable' },
      { label: 'Test Coverage', value: '92%', trend: 'up' }
    ],
    architectureType: 'blue-serverless'
  },
  {
    id: 'dallah-hub',
    name: 'Dallah Hub (Personal Productivity Automation)',
    role: 'Solo Creator & Architect',
    description: 'A sleek, automated notification engine designed to minimize administrative overhead by linking cloud metrics and notification streams together seamlessly.',
    highlights: [
      'Crafted a pure Python background script to manage scheduling triggers, database syncing, and automation parameters.',
      'Designed a lightweight and highly responsive customized React dashboard with terminal parameters.',
      'Integrates customizable webhooks delivering developer metrics, reminder states, and system anomalies on demand.'
    ],
    techStack: ['Python', 'React', 'FastAPI', 'Webhooks', 'TailwindCSS', 'SQLite', 'Cron Jobs'],
    metrics: [
      { label: 'Alert Dispatch', value: '<2s', trend: 'down' },
      { label: 'Daily Jobs', value: '150+', trend: 'up' },
      { label: 'Admin Overhead', value: '-85%', trend: 'down' }
    ],
    architectureType: 'dallah-hub'
  },
  {
    id: 'flavorfind',
    name: 'FlavorFind (AI-Driven Food Ecosystem)',
    role: 'Mobile & AI Data Pipeline Engineer',
    deploymentUrl: 'https://flavorfind-fp0l.onrender.com/',
    description: 'An intelligent, lightweight recipe recommendation mobile application targeting optimized resource consumption and food waste reduction.',
    highlights: [
      'Built a reactive mobile core using React Native and integrated deep Spoonacular API queries for real-time ingredient sorting.',
      'Configured asynchronous python data preparation pipelines to filter, clean, and map multimodal dataset curation for training pipelines.',
      'Interlinked custom generative OpenAI API modules to guide personalized menu generation and predict optimal shelf life based on user inventory.'
    ],
    techStack: ['React Native', 'OpenAI API', 'Python', 'Asynchronous Pipelines', 'Spoonacular API', 'Dataset Curation'],
    metrics: [
      { label: 'Food Waste Reduction', value: '20%', trend: 'up' },
      { label: 'Recommendation Score', value: '94%', trend: 'up' }
    ],
    architectureType: 'generic'
  },
  {
    id: 'nexusflow',
    name: 'NexusFlow',
    role: 'Cloud-Full Stack Engineer',
    deploymentUrl: 'https://nexuss-1hsa.onrender.com/',
    description: 'A production-focused workspace tailored for sleek developer integrations, secure deployment webhooks, and streamlined continuous integrations pipelines.',
    highlights: [
      'Orchestrated custom cloud pipelines to automate deployment cycles.',
      'Provides developers with live dashboard parameters detailing active build logs and cluster usage metric flows.'
    ],
    techStack: ['Node.js', 'Express', 'React', 'GitHub Actions', 'Webhooks', 'Docker', 'Render Cloud'],
    metrics: [
      { label: 'Deploy Success Rate', value: '99.9%', trend: 'stable' },
      { label: 'Log Parsing Latency', value: '0.4s', trend: 'down' }
    ],
    architectureType: 'generic'
  }
];

export const skillsData: Skill[] = [
  // Cloud
  { name: 'AWS (Solutions Architect)', level: 5, category: 'cloud' },
  { name: 'Lambda, S3, RDS, EC2', level: 5, category: 'cloud' },
  { name: 'Amplify & DynamoDB', level: 4, category: 'cloud' },
  { name: 'API Gateway & CloudFront', level: 5, category: 'cloud' },
  
  // DevOps & IaC
  { name: 'Terraform & AWS CDK', level: 5, category: 'devops' },
  { name: 'Docker Containers', level: 5, category: 'devops' },
  { name: 'Kubernetes (K8s/ECS/EKS)', level: 4, category: 'devops' },
  { name: 'Ansible & Automation', level: 4, category: 'devops' },
  { name: 'GitHub Actions & Jenkins', level: 5, category: 'devops' },

  // Backend
  { name: 'Python (Django, Flask, FastAPI)', level: 5, category: 'backend' },
  { name: 'Node.js (Express, NestJS)', level: 5, category: 'backend' },
  { name: 'REST & GraphQL APIs', level: 5, category: 'backend' },
  { name: 'WebSockets (Real-time)', level: 4, category: 'backend' },

  // Front-end & Mobile
  { name: 'React.js & Next.js', level: 5, category: 'frontend' },
  { name: 'Vue.js', level: 4, category: 'frontend' },
  { name: 'React Native & Flutter', level: 4, category: 'frontend' },
  { name: 'Tailwind CSS', level: 5, category: 'frontend' },

  // Databases & Cache
  { name: 'PostgreSQL & MySQL', level: 5, category: 'databases' },
  { name: 'MongoDB', level: 4, category: 'databases' },
  { name: 'DynamoDB', level: 4, category: 'databases' },
  { name: 'Redis Caching', level: 4, category: 'databases' },

  // Observability & Security
  { name: 'Prometheus', level: 4, category: 'observability' },
  { name: 'Grafana Dashboards', level: 5, category: 'observability' },
  { name: 'AWS CloudWatch', level: 4, category: 'observability' },
  { name: 'DAST/SAST Hardening', level: 5, category: 'observability' },

  // AI & Data
  { name: 'OpenAI API Integration', level: 5, category: 'ai' },
  { name: 'TensorFlow.js', level: 4, category: 'ai' },
  { name: 'LangChain Orchestration', level: 4, category: 'ai' },
  { name: 'Multimodal Dataset Curation', level: 5, category: 'ai' }
];

export const experienceData: Experience[] = [
  {
    company: 'Fagi Errands Services Limited',
    role: 'Lead Infrastructure Engineer',
    period: 'Jan 2026 – Present',
    keyTech: ['Python', 'Django', 'Docker', 'PostgreSQL', 'Grafana', 'Prometheus', 'WAF', 'IAM'],
    highlights: [
      'Maintain full server operations, stabilizing a highly active multi-app configuration syncing customer & rider application streams.',
      'Deploy backward-compatible versioned Python updates every Saturday morning to remove risk of legacy application crashes.',
      'Govern a strict zero-downtime deployment window (00:00 - 03:00) pushing update patches to the Play Store and App Store.',
      'Translate daily continuous SAST/DAST verification auditing logs into instant security configurations and firewall rules.'
    ]
  },
  {
    company: 'BlueTechnology',
    role: 'Cloud-Full Stack Developer',
    period: 'Aug 2025 – Jan 2026',
    keyTech: ['React', 'AWS Lambda', 'API Gateway', 'AWS CodePipeline', 'Docker', 'Jest', 'Cypress'],
    highlights: [
      'Created serverless e-commerce infrastructure backed by AWS Lambda and API Gateway for seamless transactional pipelines.',
      'Built automated CI/CD configurations with Docker and AWS CodePipeline to improve developer deployment duration by 30%.',
      'Configured automated Jest unit modules and Cypress end-to-end user path testing to guarantee high build health metrics.'
    ]
  },
  {
    company: 'Open Data Annotation',
    role: 'AI Data Operations Specialist',
    period: 'Nov 2025 – Jan 2026',
    keyTech: ['Computer Vision curation', 'Labelbox', 'CVAT', 'QA Automation'],
    highlights: [
      'Annotated and curated vast multimodal datasets for computer vision models using Labelbox, CVAT, and local formatting programs.',
      'Redesigned QA testing criteria models, contributing a 15% optimization average to ML model validation and training workflows.'
    ]
  }
];

export const educationData: Education[] = [
  {
    institution: 'The Presbyterian University of East Africa',
    degree: 'Bachelor of Science in Computer Science',
    period: '2022 – 2026 (Expected)',
    details: [
      'Deep exploration in Automated Software Testing (Manual & Automated methodologies), software architecture, and system engineering principles.',
      'Technical Depth and execution in Core Computing, Data Annotation, and Full-Stack development with Node.js and Python ecosystems.'
    ]
  }
];

export const certificationData: Certification[] = [
  {
    name: 'AWS Certified Solutions Architect – Associate (SAA)',
    issuer: 'Amazon Web Services',
    year: '2025',
    details: [
      'Advanced Cloud design focusing on resilient systems, least-privilege IAM profiles, high availability serverless computation, and EC2/RDS routing workflows.'
    ]
  },
  {
    name: 'Front-End Development & Full-Stack Integration',
    issuer: 'ALX Africa',
    year: '2025',
    details: [
      'Advanced proficiency in building reactive interfaces via React, Next.js, and API structures incorporating Python (Django/Flask) or Node.js.'
    ]
  },
  {
    name: 'Professional Foundations & Leadership',
    issuer: 'ALX Africa',
    year: '2025',
    details: [
      'Rigorous project lifecycle coordination, developer team sprints, professional communication models, and systemic critical debugging pathways.'
    ]
  }
];
