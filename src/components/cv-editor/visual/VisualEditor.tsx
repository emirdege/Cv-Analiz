'use client';

import React, { useState, useCallback } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragMoveEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { VisualEditorProvider, useVisualEditor } from '@/contexts/VisualEditorContext';
import { DraggablePhoto } from './DraggablePhoto';
import { StylePanel } from './StylePanel';
import { SortableSectionList } from './SortableSectionList';
import { PhotoShapeSelector } from './PhotoShapeSelector';
import { FontFamilySelector } from './FontFamilySelector';
import { ColorPicker } from './ColorPicker';
import { SnapGuides } from './SnapGuides';
import { useSnapToGrid } from '@/hooks/useSnapToGrid';
import { mmToPx, pxToMm, A4_WIDTH_MM, A4_HEIGHT_MM } from '@/lib/visual-editor-utils';
import { COLOR_PRESETS } from '@/types/visual-editor';

interface VisualEditorProps {
  photoUrl: string | null;
  onPhotoChange?: (url: string | null) => void;
}

type SelectedType = 'photo' | 'section' | 'element' | null;

function VisualEditorContent({ photoUrl, onPhotoChange }: VisualEditorProps) {
  const { state, setPhotoPosition, setPhotoSize, setGlobalStyles, resetToDefault } = useVisualEditor();
  const [selectedType, setSelectedType] = useState<SelectedType>(null);
  const [activeTab, setActiveTab] = useState<'layout' | 'style' | 'sections'>('layout');
  const { snapPosition, activeGuides } = useSnapToGrid();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    })
  );

  const scale = 0.5;

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, delta } = event;

      if (active.id === 'photo') {
        const newX = state.photoSettings.position.x + pxToMm(delta.x / scale);
        const newY = state.photoSettings.position.y + pxToMm(delta.y / scale);
        const snapped = snapPosition({ x: newX, y: newY });
        setPhotoPosition(snapped);
      }
    },
    [state.photoSettings.position, setPhotoPosition, snapPosition, scale]
  );

  const handleCanvasClick = () => {
    setSelectedType(null);
  };

  const applyThemePreset = (preset: keyof typeof COLOR_PRESETS) => {
    setGlobalStyles(COLOR_PRESETS[preset]);
  };

  return (
    <div className="flex h-full gap-4">
      {/* Sol Panel - Kontroller */}
      <div className="w-80 bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
        {/* Tab Bar */}
        <div className="flex border-b border-gray-200">
          {[
            { id: 'layout', label: 'Duzen' },
            { id: 'style', label: 'Stil' },
            { id: 'sections', label: 'Bolumler' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`flex-1 py-2 px-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeTab === 'layout' && (
            <>
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Foto Ayarlari</h3>
                <PhotoShapeSelector />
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
                <p className="text-xs text-gray-400">
                  Pozisyon: X={Math.round(state.photoSettings.position.x)}mm, Y={Math.round(state.photoSettings.position.y)}mm
                </p>
              </div>
            </>
          )}

          {activeTab === 'style' && (
            <>
              <div className="space-y-3">
                <h3 className="font-medium text-gray-900">Tema</h3>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(COLOR_PRESETS) as Array<keyof typeof COLOR_PRESETS>).map((preset) => (
                    <button
                      key={preset}
                      onClick={() => applyThemePreset(preset)}
                      className="p-2 border rounded-lg text-sm hover:bg-gray-50 capitalize"
                    >
                      <div
                        className="w-full h-4 rounded mb-1"
                        style={{ backgroundColor: COLOR_PRESETS[preset].primaryColor }}
                      />
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              <FontFamilySelector
                label="Font Ailesi"
                value={state.globalStyles.fontFamily}
                onChange={(font) => setGlobalStyles({ fontFamily: font })}
              />

              <ColorPicker
                label="Ana Renk"
                value={state.globalStyles.primaryColor}
                onChange={(color) => setGlobalStyles({ primaryColor: color })}
              />

              <ColorPicker
                label="Metin Rengi"
                value={state.globalStyles.textColor}
                onChange={(color) => setGlobalStyles({ textColor: color })}
              />

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Bolum Araligi</label>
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

          {activeTab === 'sections' && (
            <>
              <h3 className="font-medium text-gray-900">Bolum Sirasi</h3>
              <p className="text-xs text-gray-500 mb-2">Bolumleri surukleyerek siralayabilirsiniz</p>
              <SortableSectionList />
            </>
          )}

          <button
            onClick={resetToDefault}
            className="w-full py-2 px-4 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
          >
            Varsayilana Sifirla
          </button>
        </div>
      </div>

      {/* Sag Panel - Canvas */}
      <div className="flex-1 bg-gray-100 rounded-lg p-4 overflow-auto">
        <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
          <div
            className="relative bg-white shadow-lg mx-auto"
            style={{
              width: mmToPx(A4_WIDTH_MM) * scale,
              height: mmToPx(A4_HEIGHT_MM) * scale,
            }}
            onClick={handleCanvasClick}
          >
            <SnapGuides
              activeGuides={activeGuides}
              containerWidth={mmToPx(A4_WIDTH_MM) * scale}
              containerHeight={mmToPx(A4_HEIGHT_MM) * scale}
            />
            <DraggablePhoto
              photoUrl={photoUrl}
              isSelected={selectedType === 'photo'}
              onSelect={() => setSelectedType('photo')}
              scale={scale}
            />
            {/* CV Content Preview */}
            <div
              className="absolute text-xs"
              style={{
                top: mmToPx(15) * scale,
                left: mmToPx(15) * scale,
                fontFamily: state.globalStyles.fontFamily,
                color: state.globalStyles.textColor,
              }}
            >
              <div
                className="font-bold mb-2"
                style={{
                  fontSize: 26 * scale,
                  color: state.globalStyles.primaryColor,
                }}
              >
                Isim Soyisim
              </div>
              <div style={{ fontSize: 10 * scale }}>email@example.com | +90 555 123 4567</div>
            </div>
          </div>
        </DndContext>
      </div>
    </div>
  );
}

export function VisualEditor(props: VisualEditorProps) {
  return (
    <VisualEditorProvider>
      <VisualEditorContent {...props} />
    </VisualEditorProvider>
  );
}

export default VisualEditor;
