// Visual CV Editor Type Definitions

export type SectionType =
  | 'contact'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'certifications'
  | 'languages'
  | 'projects';

export type ElementType =
  | 'name'
  | 'section-title'
  | 'job-title'
  | 'company'
  | 'date'
  | 'content'
  | 'bullet'
  | 'skill'
  | 'contact';

export type PhotoShape = 'circle' | 'square' | 'rounded';

export type FontFamily =
  | 'Inter'
  | 'Roboto'
  | 'Open Sans'
  | 'Lato'
  | 'Montserrat'
  | 'Georgia'
  | 'Times New Roman';

export type LayoutMode =
  | 'single-column'
  | 'two-column'
  | 'sidebar-left'
  | 'sidebar-right'
  | 'freeform';

export interface Position {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number | 'auto';
}

export interface PhotoSettings {
  position: Position;
  size: { width: number; height: number };
  shape: PhotoShape;
  borderWidth: number;
  borderColor: string;
  zIndex: number;
}

export interface SectionLayout {
  sectionType: SectionType;
  position: Position;
  size: Size;
  column: 'left' | 'right' | 'full';
  order: number;
  isVisible: boolean;
  isCollapsed: boolean;
}

export interface ElementStyle {
  elementId: string;
  elementType: ElementType;
  fontSize?: number;
  fontFamily?: FontFamily;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  fontStyle?: 'normal' | 'italic';
  textAlign?: 'left' | 'center' | 'right' | 'justify';
  color?: string;
  backgroundColor?: string;
  marginTop?: number;
  marginBottom?: number;
}

export interface GlobalStyles {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;
  fontFamily: FontFamily;
  pageMargins: { top: number; right: number; bottom: number; left: number };
  sectionSpacing: number;
}

export interface VisualEditorState {
  photoSettings: PhotoSettings;
  sectionLayouts: Record<SectionType, SectionLayout>;
  elementStyles: Record<string, ElementStyle>;
  globalStyles: GlobalStyles;
  layoutMode: LayoutMode;
  selectedElementId: string | null;
  isDragging: boolean;
  isResizing: boolean;
}

export type VisualEditorAction =
  | { type: 'SET_PHOTO_POSITION'; payload: Position }
  | { type: 'SET_PHOTO_SIZE'; payload: { width: number; height: number } }
  | { type: 'SET_PHOTO_SHAPE'; payload: PhotoShape }
  | { type: 'SET_PHOTO_BORDER'; payload: { width: number; color: string } }
  | { type: 'SET_SECTION_ORDER'; payload: { sectionType: SectionType; order: number } }
  | { type: 'SET_SECTION_VISIBILITY'; payload: { sectionType: SectionType; isVisible: boolean } }
  | { type: 'SET_SECTION_COLUMN'; payload: { sectionType: SectionType; column: 'left' | 'right' | 'full' } }
  | { type: 'SET_SECTION_POSITION'; payload: { sectionType: SectionType; position: Position } }
  | { type: 'SET_ELEMENT_STYLE'; payload: ElementStyle }
  | { type: 'SET_GLOBAL_STYLES'; payload: Partial<GlobalStyles> }
  | { type: 'SET_LAYOUT_MODE'; payload: LayoutMode }
  | { type: 'SELECT_ELEMENT'; payload: string | null }
  | { type: 'SET_DRAGGING'; payload: boolean }
  | { type: 'SET_RESIZING'; payload: boolean }
  | { type: 'RESET_TO_DEFAULT' }
  | { type: 'LOAD_STATE'; payload: Partial<VisualEditorState> };

export const DEFAULT_PHOTO_SETTINGS: PhotoSettings = {
  position: { x: 155, y: 15 },
  size: { width: 40, height: 40 },
  shape: 'circle',
  borderWidth: 2,
  borderColor: '#E5E7EB',
  zIndex: 10,
};

export const DEFAULT_GLOBAL_STYLES: GlobalStyles = {
  primaryColor: '#1E40AF',
  secondaryColor: '#3B82F6',
  accentColor: '#DBEAFE',
  textColor: '#1F2937',
  backgroundColor: '#FFFFFF',
  fontFamily: 'Inter',
  pageMargins: { top: 15, right: 15, bottom: 15, left: 15 },
  sectionSpacing: 12,
};

export const FONT_SIZE_PRESETS: Record<ElementType, { min: number; default: number; max: number }> = {
  name: { min: 18, default: 26, max: 48 },
  'section-title': { min: 10, default: 12, max: 24 },
  'job-title': { min: 9, default: 11, max: 18 },
  company: { min: 9, default: 10, max: 16 },
  date: { min: 7, default: 9, max: 14 },
  content: { min: 8, default: 10, max: 16 },
  bullet: { min: 8, default: 10, max: 16 },
  skill: { min: 8, default: 9, max: 14 },
  contact: { min: 8, default: 9, max: 14 },
};

export const AVAILABLE_FONTS: FontFamily[] = [
  'Inter', 'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Georgia', 'Times New Roman',
];

export const COLOR_PRESETS = {
  professional: { primaryColor: '#1E40AF', secondaryColor: '#3B82F6', accentColor: '#DBEAFE', textColor: '#1F2937', backgroundColor: '#FFFFFF' },
  modern: { primaryColor: '#7C3AED', secondaryColor: '#A78BFA', accentColor: '#EDE9FE', textColor: '#1F2937', backgroundColor: '#FFFFFF' },
  minimal: { primaryColor: '#374151', secondaryColor: '#6B7280', accentColor: '#F3F4F6', textColor: '#111827', backgroundColor: '#FFFFFF' },
  creative: { primaryColor: '#059669', secondaryColor: '#10B981', accentColor: '#D1FAE5', textColor: '#1F2937', backgroundColor: '#FFFFFF' },
};
