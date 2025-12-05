'use client';

import React, { createContext, useContext, useEffect, ReactNode } from 'react';
import { useEditorState } from '@/hooks/useEditorState';
import { useEditorStorage, useAutoSave } from '@/hooks/useLocalStorage';
import { OptimizedCV } from '@/types/cv-optimizer';
import { EditableCV, SectionType, UserPhoto } from '@/types/cv-editor';

interface EditorContextType {
  // State
  editableCV: EditableCV;
  isLoading: boolean;
  error: string | null;
  canUndo: boolean;
  canRedo: boolean;
  hasSavedState: boolean;

  // Template actions
  setTemplate: (templateId: string) => void;

  // Photo actions
  setPhoto: (photo: UserPhoto | null) => void;

  // Content editing actions
  updateContact: (field: string, value: string) => void;
  updateSummary: (value: string) => void;
  updateItem: (section: SectionType, itemId: string, field: string, value: unknown) => void;

  // Item management
  addItem: (section: SectionType) => void;
  removeItem: (section: SectionType, itemId: string) => void;
  toggleItem: (section: SectionType, itemId: string) => void;

  // Section management
  reorderSections: (newOrder: SectionType[]) => void;
  toggleSection: (section: SectionType) => void;

  // History
  undo: () => void;
  redo: () => void;
  reset: () => void;

  // Persistence
  clearSavedState: () => void;
}

const EditorContext = createContext<EditorContextType | null>(null);

interface EditorProviderProps {
  children: ReactNode;
  initialCV: OptimizedCV;
  initialTemplateId?: string;
}

export function EditorProvider({
  children,
  initialCV,
  initialTemplateId = 'professional',
}: EditorProviderProps) {
  const { state, canUndo, canRedo, actions } = useEditorState(initialCV, initialTemplateId);
  const { hasSavedState, saveEditorState, loadEditorState, clearEditorState } = useEditorStorage();

  // Load saved state on mount
  useEffect(() => {
    const savedState = loadEditorState();
    if (savedState) {
      // Check if the saved state is for the same base CV
      if (savedState.baseCV.contact.fullName === initialCV.contact.fullName) {
        actions.loadState(savedState);
      }
    }
  }, []);

  // Auto-save on changes
  useAutoSave(state.editableCV, saveEditorState, 500);

  const contextValue: EditorContextType = {
    // State
    editableCV: state.editableCV,
    isLoading: state.isLoading,
    error: state.error,
    canUndo,
    canRedo,
    hasSavedState,

    // Actions
    setTemplate: actions.setTemplate,
    setPhoto: actions.setPhoto,
    updateContact: actions.updateContact,
    updateSummary: actions.updateSummary,
    updateItem: actions.updateItem,
    addItem: actions.addItem,
    removeItem: actions.removeItem,
    toggleItem: actions.toggleItem,
    reorderSections: actions.reorderSections,
    toggleSection: actions.toggleSection,
    undo: actions.undo,
    redo: actions.redo,
    reset: actions.reset,
    clearSavedState: clearEditorState,
  };

  return (
    <EditorContext.Provider value={contextValue}>
      {children}
    </EditorContext.Provider>
  );
}

export function useEditor(): EditorContextType {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within an EditorProvider');
  }
  return context;
}

// Utility hook for getting merged CV data (base + customizations)
export function useMergedCV() {
  const { editableCV } = useEditor();
  const { baseCV, customizations, sectionOrder, hiddenSections } = editableCV;

  // Merge contact info
  const contact = {
    ...baseCV.contact,
    ...customizations.contact,
  };

  // Merge summary
  const summary = customizations.summary ?? baseCV.summary;

  // Helper to merge items with customizations
  const mergeItems = <T extends { id: string }>(
    baseItems: T[],
    itemCustomizations: typeof customizations.experience
  ): (T & { isHidden: boolean; isNew: boolean })[] => {
    const result: (T & { isHidden: boolean; isNew: boolean })[] = [];

    // Process existing items
    for (const item of baseItems) {
      const customization = itemCustomizations.find(c => c.id === item.id);
      const isHidden = customization?.isHidden ?? false;

      result.push({
        ...item,
        ...(customization?.overrides as Partial<T>),
        isHidden,
        isNew: false,
      });
    }

    // Add new items
    for (const customization of itemCustomizations) {
      if (customization.isNew) {
        result.push({
          id: customization.id,
          ...customization.overrides,
          isHidden: customization.isHidden,
          isNew: true,
        } as T & { isHidden: boolean; isNew: boolean });
      }
    }

    return result;
  };

  // Merge all sections
  const experience = mergeItems(baseCV.experience, customizations.experience);
  const education = mergeItems(baseCV.education, customizations.education);
  const skills = mergeItems(baseCV.skills, customizations.skills);
  const projects = mergeItems(baseCV.projects, customizations.projects);
  const certifications = mergeItems(baseCV.certifications, customizations.certifications);

  // Filter visible items
  const visibleExperience = experience.filter(e => !e.isHidden);
  const visibleEducation = education.filter(e => !e.isHidden);
  const visibleSkills = skills.filter(s => !s.isHidden);
  const visibleProjects = projects.filter(p => !p.isHidden);
  const visibleCertifications = certifications.filter(c => !c.isHidden);

  // Filter visible sections
  const visibleSections = sectionOrder.filter(s => !hiddenSections.includes(s));

  return {
    contact,
    summary,
    experience: visibleExperience,
    education: visibleEducation,
    skills: visibleSkills,
    projects: visibleProjects,
    certifications: visibleCertifications,
    sectionOrder: visibleSections,
    allExperience: experience,
    allEducation: education,
    allSkills: skills,
    allProjects: projects,
    allCertifications: certifications,
    photo: editableCV.userPhoto,
    templateId: editableCV.selectedTemplateId,
    originalAtsScore: baseCV.originalAtsScore,
    optimizedAtsScore: baseCV.optimizedAtsScore,
    language: baseCV.language,
  };
}
