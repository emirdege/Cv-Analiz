'use client';

import React from 'react';
import { ElementType, FONT_SIZE_PRESETS } from '@/types/visual-editor';

interface FontSizeControlProps {
  elementType: ElementType;
  value: number;
  onChange: (size: number) => void;
  label?: string;
}

export function FontSizeControl({ elementType, value, onChange, label }: FontSizeControlProps) {
  const preset = FONT_SIZE_PRESETS[elementType];
  const { min, max } = preset;

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="flex items-center gap-2">
        <input
          type="range"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={1}
          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            min={min}
            max={max}
            className="w-14 px-2 py-1 border rounded text-sm text-center"
          />
          <span className="text-xs text-gray-500">pt</span>
        </div>
      </div>
      <div className="flex justify-between text-xs text-gray-400">
        <span>{min}pt</span>
        <span>{max}pt</span>
      </div>
    </div>
  );
}

export default FontSizeControl;
