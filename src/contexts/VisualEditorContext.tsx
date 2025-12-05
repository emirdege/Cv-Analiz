'use client';

import React, { createContext, useContext, useReducer, useCallback, useEffect, ReactNode } from 'react';
import {
  VisualEditorState,
  VisualEditorAction,
  PhotoShape,
  Position,
  SectionType,
  ElementStyle,
  GlobalStyles,
  LayoutMode,
} from '@/types/visual-editor';
import { getInitialEditorState, saveEditorState, loadEditorState, reorderSections } from '@/lib/visual-editor-utils';

interface VisualEditorContextType {
  state: VisualEditorState;
  dispatch: React.Dispatch<VisualEditorAction>;
  // Photo actions
  setPhotoPosition: (position: Position) => void;
  setPhotoSize: (width: number, height: number) => void;
  setPhotoShape: (shape: PhotoShape) => void;
  setPhotoBorder: (width: number, color: string) => void;
  // Section actions
  setSectionOrder: (sectionType: SectionType, order: number) => void;
  setSectionVisibility: (sectionType: SectionType, isVisible: boolean) => void;
  setSectionColumn: (sectionType: SectionType, column: 'left' | 'right' | 'full') => void;
  moveSectionUp: (sectionType: SectionType) => void;
  moveSectionDown: (sectionType: SectionType) => void;
  // Element style actions
  setElementStyle: (style: ElementStyle) => void;
  // Global style actions
  setGlobalStyles: (styles: Partial<GlobalStyles>) => void;
  setLayoutMode: (mode: LayoutMode) => void;
  // Selection
  selectElement: (elementId: string | null) => void;
  // State management
  resetToDefault: () => void;
}

const VisualEditorContext = createContext<VisualEditorContextType | undefined>(undefined);

function visualEditorReducer(state: VisualEditorState, action: VisualEditorAction): VisualEditorState {
  switch (action.type) {
    case 'SET_PHOTO_POSITION':
      return {
        ...state,
        photoSettings: { ...state.photoSettings, position: action.payload },
      };

    case 'SET_PHOTO_SIZE':
      return {
        ...state,
        photoSettings: { ...state.photoSettings, size: action.payload },
      };

    case 'SET_PHOTO_SHAPE':
      return {
        ...state,
        photoSettings: { ...state.photoSettings, shape: action.payload },
      };

    case 'SET_PHOTO_BORDER':
      return {
        ...state,
        photoSettings: {
          ...state.photoSettings,
          borderWidth: action.payload.width,
          borderColor: action.payload.color,
        },
      };

    case 'SET_SECTION_ORDER':
      return {
        ...state,
        sectionLayouts: {
          ...state.sectionLayouts,
          [action.payload.sectionType]: {
            ...state.sectionLayouts[action.payload.sectionType],
            order: action.payload.order,
          },
        },
      };

    case 'SET_SECTION_VISIBILITY':
      return {
        ...state,
        sectionLayouts: {
          ...state.sectionLayouts,
          [action.payload.sectionType]: {
            ...state.sectionLayouts[action.payload.sectionType],
            isVisible: action.payload.isVisible,
          },
        },
      };

    case 'SET_SECTION_COLUMN':
      return {
        ...state,
        sectionLayouts: {
          ...state.sectionLayouts,
          [action.payload.sectionType]: {
            ...state.sectionLayouts[action.payload.sectionType],
            column: action.payload.column,
          },
        },
      };

    case 'SET_SECTION_POSITION':
      return {
        ...state,
        sectionLayouts: {
          ...state.sectionLayouts,
          [action.payload.sectionType]: {
            ...state.sectionLayouts[action.payload.sectionType],
            position: action.payload.position,
          },
        },
      };

    case 'SET_ELEMENT_STYLE':
      return {
        ...state,
        elementStyles: {
          ...state.elementStyles,
          [action.payload.elementId]: action.payload,
        },
      };

    case 'SET_GLOBAL_STYLES':
      return {
        ...state,
        globalStyles: { ...state.globalStyles, ...action.payload },
      };

    case 'SET_LAYOUT_MODE':
      return {
        ...state,
        layoutMode: action.payload,
      };

    case 'SELECT_ELEMENT':
      return {
        ...state,
        selectedElementId: action.payload,
      };

    case 'SET_DRAGGING':
      return {
        ...state,
        isDragging: action.payload,
      };

    case 'SET_RESIZING':
      return {
        ...state,
        isResizing: action.payload,
      };

    case 'RESET_TO_DEFAULT':
      return getInitialEditorState();

    case 'LOAD_STATE':
      return { ...state, ...action.payload };

    default:
      return state;
  }
}

export function VisualEditorProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(visualEditorReducer, getInitialEditorState());

  // Load saved state on mount
  useEffect(() => {
    const savedState = loadEditorState();
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: savedState });
    }
  }, []);

  // Save state on changes
  useEffect(() => {
    saveEditorState(state);
  }, [state]);

  // Photo actions
  const setPhotoPosition = useCallback((position: Position) => {
    dispatch({ type: 'SET_PHOTO_POSITION', payload: position });
  }, []);

  const setPhotoSize = useCallback((width: number, height: number) => {
    dispatch({ type: 'SET_PHOTO_SIZE', payload: { width, height } });
  }, []);

  const setPhotoShape = useCallback((shape: PhotoShape) => {
    dispatch({ type: 'SET_PHOTO_SHAPE', payload: shape });
  }, []);

  const setPhotoBorder = useCallback((width: number, color: string) => {
    dispatch({ type: 'SET_PHOTO_BORDER', payload: { width, color } });
  }, []);

  // Section actions
  const setSectionOrder = useCallback((sectionType: SectionType, order: number) => {
    dispatch({ type: 'SET_SECTION_ORDER', payload: { sectionType, order } });
  }, []);

  const setSectionVisibility = useCallback((sectionType: SectionType, isVisible: boolean) => {
    dispatch({ type: 'SET_SECTION_VISIBILITY', payload: { sectionType, isVisible } });
  }, []);

  const setSectionColumn = useCallback((sectionType: SectionType, column: 'left' | 'right' | 'full') => {
    dispatch({ type: 'SET_SECTION_COLUMN', payload: { sectionType, column } });
  }, []);

  const moveSectionUp = useCallback((sectionType: SectionType) => {
    const currentOrder = state.sectionLayouts[sectionType]?.order ?? 0;
    if (currentOrder > 0) {
      const sections = Object.values(state.sectionLayouts).sort((a, b) => a.order - b.order);
      const prevSection = sections.find((s) => s.order === currentOrder - 1);
      if (prevSection) {
        dispatch({ type: 'SET_SECTION_ORDER', payload: { sectionType, order: currentOrder - 1 } });
        dispatch({ type: 'SET_SECTION_ORDER', payload: { sectionType: prevSection.sectionType, order: currentOrder } });
      }
    }
  }, [state.sectionLayouts]);

  const moveSectionDown = useCallback((sectionType: SectionType) => {
    const currentOrder = state.sectionLayouts[sectionType]?.order ?? 0;
    const maxOrder = Object.values(state.sectionLayouts).length - 1;
    if (currentOrder < maxOrder) {
      const sections = Object.values(state.sectionLayouts).sort((a, b) => a.order - b.order);
      const nextSection = sections.find((s) => s.order === currentOrder + 1);
      if (nextSection) {
        dispatch({ type: 'SET_SECTION_ORDER', payload: { sectionType, order: currentOrder + 1 } });
        dispatch({ type: 'SET_SECTION_ORDER', payload: { sectionType: nextSection.sectionType, order: currentOrder } });
      }
    }
  }, [state.sectionLayouts]);

  // Element style actions
  const setElementStyle = useCallback((style: ElementStyle) => {
    dispatch({ type: 'SET_ELEMENT_STYLE', payload: style });
  }, []);

  // Global style actions
  const setGlobalStyles = useCallback((styles: Partial<GlobalStyles>) => {
    dispatch({ type: 'SET_GLOBAL_STYLES', payload: styles });
  }, []);

  const setLayoutMode = useCallback((mode: LayoutMode) => {
    dispatch({ type: 'SET_LAYOUT_MODE', payload: mode });
  }, []);

  // Selection
  const selectElement = useCallback((elementId: string | null) => {
    dispatch({ type: 'SELECT_ELEMENT', payload: elementId });
  }, []);

  // State management
  const resetToDefault = useCallback(() => {
    dispatch({ type: 'RESET_TO_DEFAULT' });
  }, []);

  const value: VisualEditorContextType = {
    state,
    dispatch,
    setPhotoPosition,
    setPhotoSize,
    setPhotoShape,
    setPhotoBorder,
    setSectionOrder,
    setSectionVisibility,
    setSectionColumn,
    moveSectionUp,
    moveSectionDown,
    setElementStyle,
    setGlobalStyles,
    setLayoutMode,
    selectElement,
    resetToDefault,
  };

  return <VisualEditorContext.Provider value={value}>{children}</VisualEditorContext.Provider>;
}

export function useVisualEditor() {
  const context = useContext(VisualEditorContext);
  if (context === undefined) {
    throw new Error('useVisualEditor must be used within a VisualEditorProvider');
  }
  return context;
}
