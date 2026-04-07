export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  githubUrl?: string;
  liveUrl?: string;
  category: string;
  status?: 'completed' | 'in-progress';
  createdAt: number;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  imageUrl: string;
  link?: string;
  createdAt: number;
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  type: string;
  link?: string;
  createdAt: number;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface UserProfile {
  id: string;
  email: string;
  role: 'admin' | 'user';
  displayName?: string;
  photoURL?: string;
  createdAt: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: number;
}
