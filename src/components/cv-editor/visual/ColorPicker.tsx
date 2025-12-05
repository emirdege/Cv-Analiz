'use client';

import React, { useState } from 'react';
import { COLOR_PRESETS } from '@/types/visual-editor';

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
  label?: string;
  presets?: string[];
}

const defaultPresets = [
  '#1E40AF', '#3B82F6', '#7C3AED', '#A78BFA',
  '#059669', '#10B981', '#DC2626', '#F59E0B',
  '#374151', '#6B7280', '#111827', '#000000',
];

export function ColorPicker({ value, onChange, label, presets = defaultPresets }: ColorPickerProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}
      <div className="relative">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="w-10 h-10 rounded border-2 border-gray-200 shadow-sm"
            style={{ backgroundColor: value }}
          />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 px-2 py-1 border rounded text-sm font-mono"
            placeholder="#000000"
          />
        </div>

        {isOpen && (
          <div className="absolute top-full left-0 mt-2 p-3 bg-white rounded-lg shadow-lg border z-50">
            <div className="grid grid-cols-4 gap-2 mb-3">
              {presets.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => {
                    onChange(color);
                    setIsOpen(false);
                  }}
                  className={`w-8 h-8 rounded border-2 ${
                    value === color ? 'border-blue-500 ring-2 ring-blue-200' : 'border-gray-200'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <input
              type="color"
              value={value}
              onChange={(e) => onChange(e.target.value)}
              className="w-full h-8 cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ColorPicker;
