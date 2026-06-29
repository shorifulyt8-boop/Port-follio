export type ProjectCategory = 'web' | 'mobile' | 'software' | 'other';

export interface Project {
  id: string;
  title: string;
  description: string;
  extendedDescription?: string;
  category: ProjectCategory;
  techStack: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number; iconName?: string }[];
}
