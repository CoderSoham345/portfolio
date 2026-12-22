export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  tags: string[];
  metrics?: string;
  link?: string;
  github?: string;
  image: string;
  highlights: string[];
  featured?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string[];
  skills: string[];
  highlight?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  score: string;
  details: string;
}

export interface SkillCategory {
  name: string;
  icon: string;
  skills: { name: string; level: number; description: string }[];
}

export interface Achievement {
  title: string;
  organization: string;
  date: string;
  description: string;
  badge?: string;
}
