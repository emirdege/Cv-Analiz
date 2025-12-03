// OpenRouter Chat Message type
export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// Language type
export type Language = 'tr' | 'en';

// API Request body type
export interface AnalyzeResumeRequest {
  resumeText: string;
  targetRole?: string;
  language: Language;
}

// API Response type
export interface AnalyzeResumeResponse {
  ats_score: number;
  strengths: string[];
  gaps: string[];
  suggested_bullets: string[];
}

// Target role options
export const TARGET_ROLES = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'QA Engineer',
  'AI/ML Engineer',
  'DevOps Engineer',
  'Data Scientist',
  'Product Manager',
  'UI/UX Designer',
  'Mobile Developer',
] as const;

export type TargetRole = typeof TARGET_ROLES[number];
