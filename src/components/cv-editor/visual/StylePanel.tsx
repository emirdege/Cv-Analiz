'use client';

import React from 'react';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { PhotoShapeSelector } from './PhotoShapeSelector';
import { FontSizeControl } from './FontSizeControl';
import { ColorPicker } from './ColorPicker';
import { AVAILABLE_FONTS, FontFamily } from '@/types/visual-editor';

interface StylePanelProps {
  selectedType: 'photo' | 'section' | 'element' | null;
  onClose?: () => void;
}

export function StylePanel({ selectedType, onClose }: StylePanelProps) {
  const { state, setPhotoSize, setPhotoBorder, setGlobalStyles } = useVisualEditor();

  if (!selectedType) {
    return (
      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-500 text-center">
          Duzenlemek icin bir eleman secin
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg border border-gray-200 space-y-4 max-h-[500px] overflow-y-auto">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-gray-900">Stil Ayarlari</h3>
        {onClose && (
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {selectedType === 'photo' && (
        <>
          <PhotoShapeSelector />

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Foto Boyutu</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500">Genislik (mm)</label>
                <input
                  type="number"
                  value={state.photoSettings.size.width}
                  onChange={(e) => setPhotoSize(Number(e.target.value), state.photoSettings.size.height)}
                  min={20}
                  max={100}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Yukseklik (mm)</label>
                <input
                  type="number"
                  value={state.photoSettings.size.height}
                  onChange={(e) => setPhotoSize(state.photoSettings.size.width, Number(e.target.value))}
                  min={20}
                  max={100}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Cerceve</label>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-xs text-gray-500">Kalinlik (px)</label>
                <input
                  type="number"
                  value={state.photoSettings.borderWidth}
                  onChange={(e) => setPhotoBorder(Number(e.target.value), state.photoSettings.borderColor)}
                  min={0}
                  max={10}
                  className="w-full px-2 py-1 border rounded text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-500">Renk</label>
                <input
                  type="color"
                  value={state.photoSettings.borderColor}
                  onChange={(e) => setPhotoBorder(state.photoSettings.borderWidth, e.target.value)}
                  className="w-full h-8 border rounded cursor-pointer"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {(selectedType === 'section' || selectedType === 'element') && (
        <>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Font Ailesi</label>
            <select
              value={state.globalStyles.fontFamily}
              onChange={(e) => setGlobalStyles({ fontFamily: e.target.value as FontFamily })}
              className="w-full px-2 py-1 border rounded text-sm"
            >
              {AVAILABLE_FONTS.map((font) => (
                <option key={font} value={font} style={{ fontFamily: font }}>
                  {font}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Ana Renk</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={state.globalStyles.primaryColor}
                onChange={(e) => setGlobalStyles({ primaryColor: e.target.value })}
                className="w-10 h-8 border rounded cursor-pointer"
              />
              <input
                type="text"
                value={state.globalStyles.primaryColor}
                onChange={(e) => setGlobalStyles({ primaryColor: e.target.value })}
                className="flex-1 px-2 py-1 border rounded text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Metin Rengi</label>
            <div className="flex gap-2">
              <input
                type="color"
                value={state.globalStyles.textColor}
                onChange={(e) => setGlobalStyles({ textColor: e.target.value })}
                className="w-10 h-8 border rounded cursor-pointer"
              />
              <input
                type="text"
                value={state.globalStyles.textColor}
                onChange={(e) => setGlobalStyles({ textColor: e.target.value })}
                className="flex-1 px-2 py-1 border rounded text-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Bolum Araligi (mm)</label>
            <input
              type="range"
              value={state.globalStyles.sectionSpacing}
              onChange={(e) => setGlobalStyles({ sectionSpacing: Number(e.target.value) })}
              min={5}
              max={30}
              className="w-full"
            />
            <span className="text-xs text-gray-500">{state.globalStyles.sectionSpacing}mm</span>
          </div>
        </>
      )}
    </div>
  );
}

export default StylePanel;
