export interface Project {
  id: string;
  name: string;
  role: string;
  deploymentUrl?: string;
  description: string;
  highlights: string[];
  techStack: string[];
  metrics: {
    label: string;
    value: string;
    trend?: 'up' | 'down' | 'stable';
  }[];
  architectureType: 'fagi-api' | 'blue-serverless' | 'dallah-hub' | 'generic';
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'cloud' | 'devops' | 'backend' | 'frontend' | 'databases' | 'observability' | 'ai';
  icon?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  keyTech: string[];
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  details: string[];
}
