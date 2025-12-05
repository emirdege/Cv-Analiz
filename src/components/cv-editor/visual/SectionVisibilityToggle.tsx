'use client';

import React from 'react';
import { SectionType } from '@/types/visual-editor';
import { useVisualEditor } from '@/contexts/VisualEditorContext';

interface SectionVisibilityToggleProps {
  sectionType: SectionType;
  label: string;
}

export function SectionVisibilityToggle({ sectionType, label }: SectionVisibilityToggleProps) {
  const { state, setSectionVisibility } = useVisualEditor();
  const isVisible = state.sectionLayouts[sectionType]?.isVisible ?? true;

  return (
    <label className="flex items-center justify-between p-2 hover:bg-gray-50 rounded cursor-pointer">
      <span className="text-sm text-gray-700">{label}</span>
      <input
        type="checkbox"
        checked={isVisible}
        onChange={(e) => setSectionVisibility(sectionType, e.target.checked)}
        className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
      />
    </label>
  );
}

export default SectionVisibilityToggle;
