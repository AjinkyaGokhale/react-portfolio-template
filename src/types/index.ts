export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  about: string;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Skills {
  frontend: string[];
  backend: string[];
  devops: string[];
  tools: string[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  github: string;
  technologies: string[];
  featured: boolean;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
}

export interface Certification {
  id: number;
  name: string;
  issuer: string;
  year: string;
}
