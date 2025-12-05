// CV Editor Types
import { OptimizedCV, SkillLevel, SkillCategory } from './cv-optimizer';

// Template Layout Types
export type TemplateLayout = 'single-column' | 'two-column' | 'sidebar-left' | 'sidebar-right';
export type PhotoPosition = 'top-left' | 'top-right' | 'top-center' | 'sidebar' | 'none';

// Section Types
export type SectionType =
  | 'contact'
  | 'photo'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications';

// Color Scheme
export interface ColorScheme {
  primary: string;
  secondary: string;
  text: string;
  background: string;
  accent: string;
}

// Template Definition
export interface CVTemplate {
  id: string;
  name: string;
  nameTr: string;
  nameEn: string;
  description: string;
  descriptionTr: string;
  thumbnail: string;
  layout: TemplateLayout;
  colorScheme: ColorScheme;
  photoPosition: PhotoPosition;
  supportedSections: SectionType[];
}

// User Photo
export interface CropSettings {
  x: number;
  y: number;
  width: number;
  height: number;
  aspect: number;
}

export interface UserPhoto {
  id: string;
  originalDataUrl: string;
  croppedDataUrl: string;
  cropSettings: CropSettings | null;
  width: number;
  height: number;
}

// Section Configuration
export interface CVSection {
  type: SectionType;
  titleTr: string;
  titleEn: string;
  isRequired: boolean;
  canReorder: boolean;
  canAddItems: boolean;
}

// Customizations
export interface ItemCustomization {
  id: string;
  overrides: Record<string, unknown>;
  isHidden: boolean;
  isNew: boolean;
}

export interface CVCustomizations {
  contact: Partial<{
    fullName: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    website: string;
  }>;
  summary: string | null;
  experience: ItemCustomization[];
  education: ItemCustomization[];
  skills: ItemCustomization[];
  projects: ItemCustomization[];
  certifications: ItemCustomization[];
}

// Editable CV State
export interface EditableCV {
  baseCV: OptimizedCV;
  selectedTemplateId: string;
  userPhoto: UserPhoto | null;
  customizations: CVCustomizations;
  sectionOrder: SectionType[];
  hiddenSections: SectionType[];
  lastModified: string;
  isDirty: boolean;
}

// Editor History
export interface EditorHistoryEntry {
  action: EditorAction;
  timestamp: number;
  snapshot: EditableCV;
}

// Editor Actions
export type EditorAction =
  | { type: 'SET_TEMPLATE'; payload: string }
  | { type: 'SET_PHOTO'; payload: UserPhoto | null }
  | { type: 'UPDATE_CONTACT'; payload: { field: string; value: string } }
  | { type: 'UPDATE_SUMMARY'; payload: string }
  | { type: 'UPDATE_ITEM'; payload: { section: SectionType; itemId: string; field: string; value: unknown } }
  | { type: 'ADD_ITEM'; payload: { section: SectionType } }
  | { type: 'REMOVE_ITEM'; payload: { section: SectionType; itemId: string } }
  | { type: 'TOGGLE_ITEM'; payload: { section: SectionType; itemId: string } }
  | { type: 'REORDER_SECTIONS'; payload: SectionType[] }
  | { type: 'TOGGLE_SECTION'; payload: SectionType }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'RESET' }
  | { type: 'LOAD_STATE'; payload: EditableCV };

// Editor State
export interface EditorState {
  editableCV: EditableCV;
  history: EditorHistoryEntry[];
  historyIndex: number;
  isLoading: boolean;
  error: string | null;
  editingField: EditingField | null;
}

export interface EditingField {
  sectionType: SectionType;
  itemId?: string;
  fieldName: string;
}

// Default Sections
export const DEFAULT_SECTIONS: CVSection[] = [
  { type: 'contact', titleTr: 'İletişim', titleEn: 'Contact', isRequired: true, canReorder: false, canAddItems: false },
  { type: 'summary', titleTr: 'Özet', titleEn: 'Summary', isRequired: false, canReorder: true, canAddItems: false },
  { type: 'experience', titleTr: 'Deneyim', titleEn: 'Experience', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'education', titleTr: 'Eğitim', titleEn: 'Education', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'skills', titleTr: 'Beceriler', titleEn: 'Skills', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'projects', titleTr: 'Projeler', titleEn: 'Projects', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'certifications', titleTr: 'Sertifikalar', titleEn: 'Certifications', isRequired: false, canReorder: true, canAddItems: true },
];

// Default Section Order
export const DEFAULT_SECTION_ORDER: SectionType[] = [
  'contact',
  'summary',
  'experience',
  'education',
  'skills',
  'projects',
  'certifications',
];

// Create empty customizations
export function createEmptyCustomizations(): CVCustomizations {
  return {
    contact: {},
    summary: null,
    experience: [],
    education: [],
    skills: [],
    projects: [],
    certifications: [],
  };
}

// Create initial editable CV from optimized CV
export function createEditableCV(baseCV: OptimizedCV, templateId: string = 'professional'): EditableCV {
  return {
    baseCV,
    selectedTemplateId: templateId,
    userPhoto: null,
    customizations: createEmptyCustomizations(),
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenSections: [],
    lastModified: new Date().toISOString(),
    isDirty: false,
  };
}

// Generate unique ID
export function generateEditorId(): string {
  return `editor-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}
