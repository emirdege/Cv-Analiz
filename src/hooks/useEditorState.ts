'use client';

import { useReducer, useCallback } from 'react';
import {
  EditorState,
  EditorAction,
  EditableCV,
  EditorHistoryEntry,
  SectionType,
  generateEditorId,
  createEmptyCustomizations,
  DEFAULT_SECTION_ORDER,
} from '@/types/cv-editor';
import { OptimizedCV } from '@/types/cv-optimizer';

const MAX_HISTORY = 20;

function editorReducer(state: EditorState, action: EditorAction): EditorState {
  const saveToHistory = (newEditableCV: EditableCV): EditorHistoryEntry[] => {
    const entry: EditorHistoryEntry = {
      action,
      timestamp: Date.now(),
      snapshot: state.editableCV,
    };

    // Remove future history if we're not at the end
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    newHistory.push(entry);

    // Limit history size
    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift();
    }

    return newHistory;
  };

  switch (action.type) {
    case 'SET_TEMPLATE': {
      const newEditableCV: EditableCV = {
        ...state.editableCV,
        selectedTemplateId: action.payload,
        lastModified: new Date().toISOString(),
        isDirty: true,
      };
      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'SET_PHOTO': {
      const newEditableCV: EditableCV = {
        ...state.editableCV,
        userPhoto: action.payload,
        lastModified: new Date().toISOString(),
        isDirty: true,
      };
      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'UPDATE_CONTACT': {
      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          contact: {
            ...state.editableCV.customizations.contact,
            [action.payload.field]: action.payload.value,
          },
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };
      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'UPDATE_SUMMARY': {
      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          summary: action.payload,
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };
      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'UPDATE_ITEM': {
      const { section, itemId, field, value } = action.payload;
      const sectionKey = section as keyof typeof state.editableCV.customizations;

      if (sectionKey === 'contact' || sectionKey === 'summary') {
        return state;
      }

      const existingCustomizations = state.editableCV.customizations[sectionKey] || [];
      const existingIndex = existingCustomizations.findIndex(c => c.id === itemId);

      let newCustomizations;
      if (existingIndex >= 0) {
        newCustomizations = [...existingCustomizations];
        newCustomizations[existingIndex] = {
          ...newCustomizations[existingIndex],
          overrides: {
            ...newCustomizations[existingIndex].overrides,
            [field]: value,
          },
        };
      } else {
        newCustomizations = [
          ...existingCustomizations,
          {
            id: itemId,
            overrides: { [field]: value },
            isHidden: false,
            isNew: false,
          },
        ];
      }

      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          [sectionKey]: newCustomizations,
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };

      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'ADD_ITEM': {
      const { section } = action.payload;
      const sectionKey = section as keyof typeof state.editableCV.customizations;

      if (sectionKey === 'contact' || sectionKey === 'summary') {
        return state;
      }

      const existingCustomizations = state.editableCV.customizations[sectionKey] || [];
      const newItem = {
        id: generateEditorId(),
        overrides: {},
        isHidden: false,
        isNew: true,
      };

      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          [sectionKey]: [...existingCustomizations, newItem],
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };

      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'REMOVE_ITEM': {
      const { section, itemId } = action.payload;
      const sectionKey = section as keyof typeof state.editableCV.customizations;

      if (sectionKey === 'contact' || sectionKey === 'summary') {
        return state;
      }

      const existingCustomizations = state.editableCV.customizations[sectionKey] || [];
      const existingIndex = existingCustomizations.findIndex(c => c.id === itemId);

      let newCustomizations;
      if (existingIndex >= 0 && existingCustomizations[existingIndex].isNew) {
        // Remove completely if it's a new item
        newCustomizations = existingCustomizations.filter(c => c.id !== itemId);
      } else {
        // Mark as hidden if it's an existing item
        newCustomizations = existingCustomizations.map(c =>
          c.id === itemId ? { ...c, isHidden: true } : c
        );
        // If item wasn't in customizations yet, add it as hidden
        if (existingIndex < 0) {
          newCustomizations.push({
            id: itemId,
            overrides: {},
            isHidden: true,
            isNew: false,
          });
        }
      }

      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          [sectionKey]: newCustomizations,
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };

      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'TOGGLE_ITEM': {
      const { section, itemId } = action.payload;
      const sectionKey = section as keyof typeof state.editableCV.customizations;

      if (sectionKey === 'contact' || sectionKey === 'summary') {
        return state;
      }

      const existingCustomizations = state.editableCV.customizations[sectionKey] || [];
      const existingIndex = existingCustomizations.findIndex(c => c.id === itemId);

      let newCustomizations;
      if (existingIndex >= 0) {
        newCustomizations = existingCustomizations.map(c =>
          c.id === itemId ? { ...c, isHidden: !c.isHidden } : c
        );
      } else {
        newCustomizations = [
          ...existingCustomizations,
          { id: itemId, overrides: {}, isHidden: true, isNew: false },
        ];
      }

      const newEditableCV: EditableCV = {
        ...state.editableCV,
        customizations: {
          ...state.editableCV.customizations,
          [sectionKey]: newCustomizations,
        },
        lastModified: new Date().toISOString(),
        isDirty: true,
      };

      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'REORDER_SECTIONS': {
      const newEditableCV: EditableCV = {
        ...state.editableCV,
        sectionOrder: action.payload,
        lastModified: new Date().toISOString(),
        isDirty: true,
      };
      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'TOGGLE_SECTION': {
      const section = action.payload;
      const isHidden = state.editableCV.hiddenSections.includes(section);

      const newEditableCV: EditableCV = {
        ...state.editableCV,
        hiddenSections: isHidden
          ? state.editableCV.hiddenSections.filter(s => s !== section)
          : [...state.editableCV.hiddenSections, section],
        lastModified: new Date().toISOString(),
        isDirty: true,
      };

      return {
        ...state,
        editableCV: newEditableCV,
        history: saveToHistory(newEditableCV),
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'UNDO': {
      if (state.historyIndex <= 0) return state;

      const previousEntry = state.history[state.historyIndex - 1];
      if (!previousEntry) return state;

      return {
        ...state,
        editableCV: previousEntry.snapshot,
        historyIndex: state.historyIndex - 1,
      };
    }

    case 'REDO': {
      if (state.historyIndex >= state.history.length - 1) return state;

      const nextEntry = state.history[state.historyIndex + 1];
      if (!nextEntry) return state;

      // Apply the action to get the state after
      const nextState = editorReducer(
        { ...state, editableCV: nextEntry.snapshot },
        nextEntry.action
      );

      return {
        ...nextState,
        historyIndex: state.historyIndex + 1,
      };
    }

    case 'RESET': {
      return {
        ...state,
        editableCV: {
          ...state.editableCV,
          customizations: createEmptyCustomizations(),
          sectionOrder: [...DEFAULT_SECTION_ORDER],
          hiddenSections: [],
          userPhoto: null,
          lastModified: new Date().toISOString(),
          isDirty: false,
        },
        history: [],
        historyIndex: -1,
      };
    }

    case 'LOAD_STATE': {
      return {
        ...state,
        editableCV: action.payload,
        history: [],
        historyIndex: -1,
      };
    }

    default:
      return state;
  }
}

export function createInitialState(baseCV: OptimizedCV, templateId: string = 'professional'): EditorState {
  return {
    editableCV: {
      baseCV,
      selectedTemplateId: templateId,
      userPhoto: null,
      customizations: createEmptyCustomizations(),
      sectionOrder: [...DEFAULT_SECTION_ORDER],
      hiddenSections: [],
      lastModified: new Date().toISOString(),
      isDirty: false,
    },
    history: [],
    historyIndex: -1,
    isLoading: false,
    error: null,
    editingField: null,
  };
}

export function useEditorState(baseCV: OptimizedCV, initialTemplateId: string = 'professional') {
  const [state, dispatch] = useReducer(editorReducer, createInitialState(baseCV, initialTemplateId));

  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1;

  const setTemplate = useCallback((templateId: string) => {
    dispatch({ type: 'SET_TEMPLATE', payload: templateId });
  }, []);

  const setPhoto = useCallback((photo: typeof state.editableCV.userPhoto) => {
    dispatch({ type: 'SET_PHOTO', payload: photo });
  }, []);

  const updateContact = useCallback((field: string, value: string) => {
    dispatch({ type: 'UPDATE_CONTACT', payload: { field, value } });
  }, []);

  const updateSummary = useCallback((value: string) => {
    dispatch({ type: 'UPDATE_SUMMARY', payload: value });
  }, []);

  const updateItem = useCallback((section: SectionType, itemId: string, field: string, value: unknown) => {
    dispatch({ type: 'UPDATE_ITEM', payload: { section, itemId, field, value } });
  }, []);

  const addItem = useCallback((section: SectionType) => {
    dispatch({ type: 'ADD_ITEM', payload: { section } });
  }, []);

  const removeItem = useCallback((section: SectionType, itemId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { section, itemId } });
  }, []);

  const toggleItem = useCallback((section: SectionType, itemId: string) => {
    dispatch({ type: 'TOGGLE_ITEM', payload: { section, itemId } });
  }, []);

  const reorderSections = useCallback((newOrder: SectionType[]) => {
    dispatch({ type: 'REORDER_SECTIONS', payload: newOrder });
  }, []);

  const toggleSection = useCallback((section: SectionType) => {
    dispatch({ type: 'TOGGLE_SECTION', payload: section });
  }, []);

  const undo = useCallback(() => {
    dispatch({ type: 'UNDO' });
  }, []);

  const redo = useCallback(() => {
    dispatch({ type: 'REDO' });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const loadState = useCallback((editableCV: EditableCV) => {
    dispatch({ type: 'LOAD_STATE', payload: editableCV });
  }, []);

  return {
    state,
    dispatch,
    canUndo,
    canRedo,
    actions: {
      setTemplate,
      setPhoto,
      updateContact,
      updateSummary,
      updateItem,
      addItem,
      removeItem,
      toggleItem,
      reorderSections,
      toggleSection,
      undo,
      redo,
      reset,
      loadState,
    },
  };
}
