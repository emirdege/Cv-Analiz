'use client';

import React from 'react';
import { mmToPx, A4_WIDTH_MM, A4_HEIGHT_MM } from '@/lib/visual-editor-utils';

interface SnapGuide {
  type: 'horizontal' | 'vertical';
  position: number;
  label?: string;
}

interface SnapGuidesProps {
  activeGuides: SnapGuide[];
  containerWidth?: number;
  containerHeight?: number;
  color?: string;
}

export function SnapGuides({
  activeGuides,
  containerWidth = mmToPx(A4_WIDTH_MM),
  containerHeight = mmToPx(A4_HEIGHT_MM),
  color = '#3B82F6',
}: SnapGuidesProps) {
  if (activeGuides.length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-40">
      {activeGuides.map((guide, index) => (
        <div
          key={`${guide.type}-${guide.position}-${index}`}
          className="absolute"
          style={
            guide.type === 'horizontal'
              ? {
                  top: mmToPx(guide.position),
                  left: 0,
                  right: 0,
                  height: 1,
                  backgroundColor: color,
                  opacity: 0.8,
                }
              : {
                  left: mmToPx(guide.position),
                  top: 0,
                  bottom: 0,
                  width: 1,
                  backgroundColor: color,
                  opacity: 0.8,
                }
          }
        >
          {guide.label && (
            <span
              className="absolute text-xs px-1 rounded"
              style={{
                backgroundColor: color,
                color: 'white',
                ...(guide.type === 'horizontal'
                  ? { left: 4, top: -8 }
                  : { top: 4, left: 4 }),
              }}
            >
              {guide.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default SnapGuides;
