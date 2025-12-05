// CV Optimizer Types - Based on data-model.md

// Skill level types
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type SkillCategory =
  | 'Programming Languages'
  | 'Frameworks & Libraries'
  | 'Databases'
  | 'Cloud & DevOps'
  | 'Tools & Platforms'
  | 'Soft Skills'
  | 'Languages'
  | 'Other';

// Contact information
export interface ContactInfo {
  fullName: string;
  email: string | null;
  phone: string | null;
  location: string | null;
  linkedin: string | null;
  github: string | null;
  website: string | null;
}

// Work experience entry
export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string | null;
  startDate: string;
  endDate: string | null;
  isCurrentRole: boolean;
  bullets: string[];
  skillsUsed: string[];
}

// Education entry
export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string | null;
  startDate: string | null;
  endDate: string | null;
  gpa: string | null;
  achievements: string[];
}

// Skill with proficiency level
export interface Skill {
  id: string;
  name: string;
  level: SkillLevel;
  levelScore: number; // 0-100 for progress bar
  category: SkillCategory;
}

// Project entry
export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  url: string | null;
  highlights: string[];
}

// Certification entry
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string | null;
  expiryDate: string | null;
  credentialId: string | null;
}

// Main optimized CV structure
export interface OptimizedCV {
  // Metadata
  originalAtsScore: number;
  optimizedAtsScore: number;
  language: 'tr' | 'en';
  targetRole: string | null;

  // Sections
  contact: ContactInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];

  // Optimization metadata
  improvements: string[];
  generatedAt: string;
}

// API Request/Response types
export interface OptimizeCVRequest {
  resumeText: string;
  targetRole?: string;
  language: 'tr' | 'en';
}

export interface OptimizeCVResponse {
  success: true;
  data: OptimizedCV;
}

export type OptimizeErrorCode = 'INVALID_INPUT' | 'AI_ERROR' | 'PARSE_ERROR';

export interface OptimizeCVError {
  success: false;
  error: string;
  code: OptimizeErrorCode;
}

export type OptimizeCVResult = OptimizeCVResponse | OptimizeCVError;

// PDF Generation types
export interface GeneratePDFRequest {
  cv: OptimizedCV;
  template?: 'professional';
}

export type PDFErrorCode = 'INVALID_INPUT' | 'GENERATION_ERROR' | 'TEMPLATE_ERROR';

export interface GeneratePDFError {
  success: false;
  error: string;
  code: PDFErrorCode;
}

// Skill level score mapping
export const SKILL_LEVEL_SCORES: Record<SkillLevel, number> = {
  Beginner: 25,
  Intermediate: 50,
  Advanced: 75,
  Expert: 100,
};

// Helper to get skill level from score
export function getSkillLevelFromScore(score: number): SkillLevel {
  if (score >= 90) return 'Expert';
  if (score >= 70) return 'Advanced';
  if (score >= 40) return 'Intermediate';
  return 'Beginner';
}

// Generate unique ID
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
