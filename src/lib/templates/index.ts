import { CVTemplate } from '@/types/cv-editor';

// Template definitions
export const TEMPLATES: CVTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    nameTr: 'Profesyonel',
    nameEn: 'Professional',
    description: 'Clean, corporate look for traditional industries',
    descriptionTr: 'Geleneksel sektörler için temiz, kurumsal görünüm',
    thumbnail: '/templates/professional-thumb.svg',
    layout: 'single-column',
    colorScheme: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      text: '#1f2937',
      background: '#ffffff',
      accent: '#dbeafe',
    },
    photoPosition: 'top-right',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'education', 'skills', 'certifications'],
  },
  {
    id: 'modern',
    name: 'Modern',
    nameTr: 'Modern',
    nameEn: 'Modern',
    description: 'Contemporary design with sidebar',
    descriptionTr: 'Yan panel ile çağdaş tasarım',
    thumbnail: '/templates/modern-thumb.svg',
    layout: 'sidebar-left',
    colorScheme: {
      primary: '#059669',
      secondary: '#10b981',
      text: '#1f2937',
      background: '#ffffff',
      accent: '#d1fae5',
    },
    photoPosition: 'sidebar',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'education', 'skills', 'projects'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    nameTr: 'Minimal',
    nameEn: 'Minimal',
    description: 'Simple and elegant, ATS-optimized',
    descriptionTr: 'Basit ve şık, ATS uyumlu',
    thumbnail: '/templates/minimal-thumb.svg',
    layout: 'single-column',
    colorScheme: {
      primary: '#374151',
      secondary: '#6b7280',
      text: '#111827',
      background: '#ffffff',
      accent: '#f3f4f6',
    },
    photoPosition: 'none',
    supportedSections: ['contact', 'summary', 'experience', 'education', 'skills', 'certifications'],
  },
  {
    id: 'creative',
    name: 'Creative',
    nameTr: 'Yaratıcı',
    nameEn: 'Creative',
    description: 'Bold design for creative professionals',
    descriptionTr: 'Yaratıcı profesyoneller için cesur tasarım',
    thumbnail: '/templates/creative-thumb.svg',
    layout: 'two-column',
    colorScheme: {
      primary: '#7c3aed',
      secondary: '#a78bfa',
      text: '#1f2937',
      background: '#ffffff',
      accent: '#ede9fe',
    },
    photoPosition: 'top-center',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'skills', 'projects'],
  },
];

// Get template by ID
export function getTemplate(id: string): CVTemplate | undefined {
  return TEMPLATES.find(t => t.id === id);
}

// Get template name by language
export function getTemplateName(template: CVTemplate, language: 'tr' | 'en'): string {
  return language === 'tr' ? template.nameTr : template.nameEn;
}

// Get template description by language
export function getTemplateDescription(template: CVTemplate, language: 'tr' | 'en'): string {
  return language === 'tr' ? template.descriptionTr : template.description;
}

// Check if template supports a section
export function templateSupportsSection(template: CVTemplate, section: string): boolean {
  return template.supportedSections.includes(section as typeof template.supportedSections[number]);
}

// Default template ID
export const DEFAULT_TEMPLATE_ID = 'professional';
