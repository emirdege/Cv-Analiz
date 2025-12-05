'use client';

import React from 'react';
import { PhotoShape } from '@/types/visual-editor';
import { useVisualEditor } from '@/contexts/VisualEditorContext';

interface PhotoShapeSelectorProps {
  value?: PhotoShape;
  onChange?: (shape: PhotoShape) => void;
}

const shapes: { value: PhotoShape; label: string; icon: React.ReactNode }[] = [
  {
    value: 'circle',
    label: 'Daire',
    icon: (
      <div className="w-6 h-6 rounded-full border-2 border-current" />
    ),
  },
  {
    value: 'square',
    label: 'Kare',
    icon: (
      <div className="w-6 h-6 border-2 border-current" />
    ),
  },
  {
    value: 'rounded',
    label: 'Yuvarlatilmis',
    icon: (
      <div className="w-6 h-6 rounded-lg border-2 border-current" />
    ),
  },
];

export function PhotoShapeSelector({ value, onChange }: PhotoShapeSelectorProps) {
  const { state, setPhotoShape } = useVisualEditor();
  const currentShape = value ?? state.photoSettings.shape;

  const handleChange = (shape: PhotoShape) => {
    if (onChange) {
      onChange(shape);
    } else {
      setPhotoShape(shape);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">Foto Sekli</label>
      <div className="flex gap-2">
        {shapes.map((shape) => (
          <button
            key={shape.value}
            type="button"
            onClick={() => handleChange(shape.value)}
            className={`flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-colors ${
              currentShape === shape.value
                ? 'border-blue-500 bg-blue-50 text-blue-600'
                : 'border-gray-200 hover:border-gray-300 text-gray-600'
            }`}
            title={shape.label}
          >
            {shape.icon}
            <span className="text-xs mt-1">{shape.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default PhotoShapeSelector;
