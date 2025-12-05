// Visual Editor Utility Functions

import { Position, SectionType, SectionLayout, VisualEditorState, DEFAULT_PHOTO_SETTINGS, DEFAULT_GLOBAL_STYLES } from '@/types/visual-editor';

// A4 dimensions in mm
export const A4_WIDTH_MM = 210;
export const A4_HEIGHT_MM = 297;

// Grid size for snap
export const GRID_SIZE_MM = 5;
export const SNAP_THRESHOLD_PX = 10;

// Convert mm to pixels (assuming 96 DPI)
export function mmToPx(mm: number): number {
  return (mm / 25.4) * 96;
}

// Convert pixels to mm
export function pxToMm(px: number): number {
  return (px / 96) * 25.4;
}

// Snap position to grid
export function snapToGrid(position: Position, gridSize: number = GRID_SIZE_MM): Position {
  return {
    x: Math.round(position.x / gridSize) * gridSize,
    y: Math.round(position.y / gridSize) * gridSize,
  };
}

// Clamp position within A4 bounds
export function clampPosition(position: Position, elementWidth: number, elementHeight: number): Position {
  return {
    x: Math.max(0, Math.min(position.x, A4_WIDTH_MM - elementWidth)),
    y: Math.max(0, Math.min(position.y, A4_HEIGHT_MM - elementHeight)),
  };
}

// Calculate center alignment guides
export function getCenterGuides(containerWidth: number, containerHeight: number): { horizontal: number; vertical: number } {
  return {
    horizontal: containerHeight / 2,
    vertical: containerWidth / 2,
  };
}

// Check if position is near a guide line
export function isNearGuide(value: number, guide: number, threshold: number = SNAP_THRESHOLD_PX): boolean {
  return Math.abs(value - guide) < threshold;
}

// Generate element ID
export function generateElementId(sectionType: SectionType, index?: number): string {
  return index !== undefined ? `${sectionType}-${index}` : sectionType;
}

// Get default section layouts
export function getDefaultSectionLayouts(): Record<SectionType, SectionLayout> {
  const sections: SectionType[] = ['contact', 'summary', 'experience', 'education', 'skills', 'certifications', 'languages', 'projects'];

  return sections.reduce((acc, sectionType, index) => {
    acc[sectionType] = {
      sectionType,
      position: { x: 15, y: 60 + index * 40 },
      size: { width: 180, height: 'auto' },
      column: 'full',
      order: index,
      isVisible: ['contact', 'summary', 'experience', 'education', 'skills'].includes(sectionType),
      isCollapsed: false,
    };
    return acc;
  }, {} as Record<SectionType, SectionLayout>);
}

// Get initial editor state
export function getInitialEditorState(): VisualEditorState {
  return {
    photoSettings: { ...DEFAULT_PHOTO_SETTINGS },
    sectionLayouts: getDefaultSectionLayouts(),
    elementStyles: {},
    globalStyles: { ...DEFAULT_GLOBAL_STYLES },
    layoutMode: 'single-column',
    selectedElementId: null,
    isDragging: false,
    isResizing: false,
  };
}

// Reorder sections
export function reorderSections(
  layouts: Record<SectionType, SectionLayout>,
  fromSection: SectionType,
  toSection: SectionType
): Record<SectionType, SectionLayout> {
  const fromOrder = layouts[fromSection].order;
  const toOrder = layouts[toSection].order;

  const newLayouts = { ...layouts };

  Object.keys(newLayouts).forEach((key) => {
    const section = key as SectionType;
    const layout = newLayouts[section];

    if (section === fromSection) {
      newLayouts[section] = { ...layout, order: toOrder };
    } else if (fromOrder < toOrder) {
      if (layout.order > fromOrder && layout.order <= toOrder) {
        newLayouts[section] = { ...layout, order: layout.order - 1 };
      }
    } else {
      if (layout.order >= toOrder && layout.order < fromOrder) {
        newLayouts[section] = { ...layout, order: layout.order + 1 };
      }
    }
  });

  return newLayouts;
}

// Get sorted sections by order
export function getSortedSections(layouts: Record<SectionType, SectionLayout>): SectionLayout[] {
  return Object.values(layouts)
    .filter((layout) => layout.isVisible)
    .sort((a, b) => a.order - b.order);
}

// Apply element style to CSS
export function elementStyleToCSS(style: Partial<{
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  fontStyle?: string;
  textAlign?: string;
  color?: string;
  backgroundColor?: string;
  marginTop?: number;
  marginBottom?: number;
}>): React.CSSProperties {
  const css: React.CSSProperties = {};

  if (style.fontSize) css.fontSize = `${style.fontSize}pt`;
  if (style.fontFamily) css.fontFamily = style.fontFamily;
  if (style.fontWeight) css.fontWeight = style.fontWeight;
  if (style.fontStyle) css.fontStyle = style.fontStyle;
  if (style.textAlign) css.textAlign = style.textAlign as 'left' | 'center' | 'right' | 'justify';
  if (style.color) css.color = style.color;
  if (style.backgroundColor) css.backgroundColor = style.backgroundColor;
  if (style.marginTop) css.marginTop = `${style.marginTop}mm`;
  if (style.marginBottom) css.marginBottom = `${style.marginBottom}mm`;

  return css;
}

// Validate hex color
export function isValidHexColor(color: string): boolean {
  return /^#([0-9A-Fa-f]{3}){1,2}$/.test(color);
}

// Lighten/darken color
export function adjustColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = ((num >> 8) & 0x00ff) + amt;
  const B = (num & 0x0000ff) + amt;

  return `#${(
    0x1000000 +
    (R < 255 ? (R < 1 ? 0 : R) : 255) * 0x10000 +
    (G < 255 ? (G < 1 ? 0 : G) : 255) * 0x100 +
    (B < 255 ? (B < 1 ? 0 : B) : 255)
  )
    .toString(16)
    .slice(1)}`;
}

// Save state to localStorage
export function saveEditorState(state: VisualEditorState): void {
  try {
    localStorage.setItem('visual-editor-state', JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save editor state:', e);
  }
}

// Load state from localStorage
export function loadEditorState(): Partial<VisualEditorState> | null {
  try {
    const saved = localStorage.getItem('visual-editor-state');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    console.error('Failed to load editor state:', e);
    return null;
  }
}
