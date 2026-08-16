export interface Project {
  id: string;
  index: string;
  title: string;
  category: "Full-Stack" | "Research" | "Systems" | "Contribution";
  description: string;
  metrics?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
}
