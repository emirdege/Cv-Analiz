# Data Model: CV Template Editor

## Core Types

### Template

```typescript
interface CVTemplate {
  id: string;                    // Unique template identifier (e.g., 'professional', 'modern')
  name: string;                  // Display name (e.g., 'Professional', 'Modern')
  nameEn: string;                // English name
  nameTr: string;                // Turkish name
  description: string;           // Brief description
  thumbnail: string;             // Path to thumbnail image
  layout: TemplateLayout;        // Layout configuration
  colorScheme: ColorScheme;      // Color configuration
  photoPosition: PhotoPosition;  // Where photo appears
  supportedSections: SectionType[]; // Which sections this template supports
}

type TemplateLayout = 'single-column' | 'two-column' | 'sidebar-left' | 'sidebar-right';

interface ColorScheme {
  primary: string;      // Main accent color
  secondary: string;    // Secondary color
  text: string;         // Main text color
  background: string;   // Background color
  accent: string;       // Highlight color
}

type PhotoPosition = 'top-left' | 'top-right' | 'top-center' | 'sidebar' | 'none';
```

### UserPhoto

```typescript
interface UserPhoto {
  id: string;
  originalDataUrl: string;   // Original uploaded image as data URL
  croppedDataUrl: string;    // Cropped/processed image as data URL
  cropSettings: CropSettings | null;
  width: number;
  height: number;
}

interface CropSettings {
  x: number;      // Crop start X (percentage)
  y: number;      // Crop start Y (percentage)
  width: number;  // Crop width (percentage)
  height: number; // Crop height (percentage)
  aspect: number; // Aspect ratio (e.g., 1 for square)
}
```

### EditableCV

```typescript
interface EditableCV {
  // Base optimized CV data
  baseCV: OptimizedCV;

  // Editor state
  selectedTemplateId: string;
  userPhoto: UserPhoto | null;

  // Customizations
  customizations: CVCustomizations;
  sectionOrder: SectionType[];
  hiddenSections: SectionType[];

  // History for undo/redo
  history: EditorHistoryEntry[];
  historyIndex: number;

  // Metadata
  lastModified: string;
  isDirty: boolean;
}

interface CVCustomizations {
  contact: Partial<ContactInfo>;
  summary: string | null;
  experience: ExperienceCustomization[];
  education: EducationCustomization[];
  skills: SkillCustomization[];
  projects: ProjectCustomization[];
  certifications: CertificationCustomization[];
}

// Customization types allow partial overrides
interface ExperienceCustomization {
  id: string;
  overrides: Partial<Experience>;
  isHidden: boolean;
  isNew: boolean;  // For newly added items
}

interface SkillCustomization {
  id: string;
  overrides: Partial<Skill>;
  isHidden: boolean;
  isNew: boolean;
}

// Similar for other sections...
```

### Section Types

```typescript
type SectionType =
  | 'contact'
  | 'photo'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'languages';

interface CVSection {
  type: SectionType;
  title: string;
  titleTr: string;
  titleEn: string;
  isRequired: boolean;   // Cannot be removed
  canReorder: boolean;   // Can change position
  canAddItems: boolean;  // Can add new items
}

const DEFAULT_SECTIONS: CVSection[] = [
  { type: 'contact', title: 'Contact', isRequired: true, canReorder: false, canAddItems: false },
  { type: 'summary', title: 'Summary', isRequired: false, canReorder: true, canAddItems: false },
  { type: 'experience', title: 'Experience', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'education', title: 'Education', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'skills', title: 'Skills', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'projects', title: 'Projects', isRequired: false, canReorder: true, canAddItems: true },
  { type: 'certifications', title: 'Certifications', isRequired: false, canReorder: true, canAddItems: true },
];
```

### Editor State & Actions

```typescript
interface EditorState {
  editableCV: EditableCV;
  activeTemplate: CVTemplate;
  isLoading: boolean;
  isSaving: boolean;
  error: string | null;
  editingField: EditingField | null;
}

interface EditingField {
  sectionType: SectionType;
  itemId?: string;
  fieldName: string;
}

type EditorAction =
  | { type: 'SET_TEMPLATE'; payload: string }
  | { type: 'SET_PHOTO'; payload: UserPhoto | null }
  | { type: 'UPDATE_FIELD'; payload: { section: SectionType; itemId?: string; field: string; value: any } }
  | { type: 'ADD_ITEM'; payload: { section: SectionType } }
  | { type: 'REMOVE_ITEM'; payload: { section: SectionType; itemId: string } }
  | { type: 'REORDER_SECTIONS'; payload: SectionType[] }
  | { type: 'TOGGLE_SECTION'; payload: SectionType }
  | { type: 'UNDO' }
  | { type: 'REDO' }
  | { type: 'RESET' };

interface EditorHistoryEntry {
  action: EditorAction;
  timestamp: number;
  snapshot: EditableCV;  // State before action
}
```

### Available Templates

```typescript
const AVAILABLE_TEMPLATES: CVTemplate[] = [
  {
    id: 'professional',
    name: 'Professional',
    nameTr: 'Profesyonel',
    nameEn: 'Professional',
    description: 'Clean, corporate look for traditional industries',
    thumbnail: '/templates/professional-thumb.png',
    layout: 'single-column',
    colorScheme: { primary: '#1e40af', secondary: '#3b82f6', text: '#1f2937', background: '#ffffff', accent: '#dbeafe' },
    photoPosition: 'top-right',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'education', 'skills', 'certifications'],
  },
  {
    id: 'modern',
    name: 'Modern',
    nameTr: 'Modern',
    nameEn: 'Modern',
    description: 'Contemporary design with sidebar',
    thumbnail: '/templates/modern-thumb.png',
    layout: 'sidebar-left',
    colorScheme: { primary: '#059669', secondary: '#10b981', text: '#1f2937', background: '#ffffff', accent: '#d1fae5' },
    photoPosition: 'sidebar',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'education', 'skills', 'projects'],
  },
  {
    id: 'minimal',
    name: 'Minimal',
    nameTr: 'Minimal',
    nameEn: 'Minimal',
    description: 'Simple and elegant, ATS-optimized',
    thumbnail: '/templates/minimal-thumb.png',
    layout: 'single-column',
    colorScheme: { primary: '#374151', secondary: '#6b7280', text: '#111827', background: '#ffffff', accent: '#f3f4f6' },
    photoPosition: 'none',
    supportedSections: ['contact', 'summary', 'experience', 'education', 'skills', 'certifications'],
  },
  {
    id: 'creative',
    name: 'Creative',
    nameTr: 'Yaratıcı',
    nameEn: 'Creative',
    description: 'Bold design for creative professionals',
    thumbnail: '/templates/creative-thumb.png',
    layout: 'two-column',
    colorScheme: { primary: '#7c3aed', secondary: '#a78bfa', text: '#1f2937', background: '#ffffff', accent: '#ede9fe' },
    photoPosition: 'top-center',
    supportedSections: ['contact', 'photo', 'summary', 'experience', 'skills', 'projects'],
  },
];
```

## Storage Schema

### LocalStorage Keys

```typescript
const STORAGE_KEYS = {
  EDITABLE_CV: 'cv-editor-state',
  SELECTED_TEMPLATE: 'cv-editor-template',
  USER_PHOTO: 'cv-editor-photo',
  EDIT_HISTORY: 'cv-editor-history',
};
```

### Persistence Strategy

1. Auto-save on every change (debounced 500ms)
2. Store full EditableCV state in localStorage
3. Photo stored separately as data URL (size limit consideration)
4. History limited to last 20 actions
5. Clear storage on successful PDF download (optional)
