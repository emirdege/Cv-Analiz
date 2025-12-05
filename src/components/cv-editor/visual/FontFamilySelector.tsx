'use client';

import React from 'react';
import { AVAILABLE_FONTS, FontFamily } from '@/types/visual-editor';

interface FontFamilySelectorProps {
  value: FontFamily;
  onChange: (font: FontFamily) => void;
  label?: string;
}

export function FontFamilySelector({ value, onChange, label }: FontFamilySelectorProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as FontFamily)}
        className="w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      >
        {AVAILABLE_FONTS.map((font) => (
          <option key={font} value={font} style={{ fontFamily: font }}>
            {font}
          </option>
        ))}
      </select>
      <p className="text-xs text-gray-500" style={{ fontFamily: value }}>
        Ornek metin - {value}
      </p>
    </div>
  );
}

export default FontFamilySelector;
