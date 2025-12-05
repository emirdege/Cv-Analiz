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

// PDF Upload Types
export type InputMethod = 'text' | 'pdf';

export type UploadStatus =
  | 'idle'
  | 'selected'
  | 'uploading'
  | 'processing'
  | 'success'
  | 'error';

export type ErrorCode =
  | 'INVALID_FILE_TYPE'
  | 'FILE_TOO_LARGE'
  | 'ENCRYPTED_PDF'
  | 'NO_TEXT_CONTENT'
  | 'CORRUPTED_FILE'
  | 'PROCESSING_ERROR';

export interface PDFInfo {
  title?: string;
  author?: string;
  subject?: string;
  creator?: string;
}

export interface ExtractPDFResponse {
  success: true;
  text: string;
  pages: number;
  info?: PDFInfo;
}

export interface ExtractPDFError {
  success: false;
  error: string;
  code?: ErrorCode;
}

export type ExtractPDFResult = ExtractPDFResponse | ExtractPDFError;

export interface UploadState {
  status: UploadStatus;
  fileName: string | null;
  fileSize: number | null;
  extractedText: string | null;
  error: string | null;
}
