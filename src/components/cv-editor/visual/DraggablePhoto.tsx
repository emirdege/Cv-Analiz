'use client';

import React, { useCallback, useState, useRef, useEffect } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { useVisualEditor } from '@/contexts/VisualEditorContext';
import { ResizeHandles } from './ResizeHandles';
import { mmToPx, pxToMm, clampPosition } from '@/lib/visual-editor-utils';
import { PhotoShape } from '@/types/visual-editor';

interface DraggablePhotoProps {
  photoUrl: string | null;
  isSelected?: boolean;
  onSelect?: () => void;
  scale?: number;
}

export function DraggablePhoto({ photoUrl, isSelected = false, onSelect, scale = 1 }: DraggablePhotoProps) {
  const { state, setPhotoPosition, setPhotoSize, dispatch } = useVisualEditor();
  const { photoSettings } = state;
  const containerRef = useRef<HTMLDivElement>(null);

  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: 'photo',
  });

  const [localSize, setLocalSize] = useState(photoSettings.size);

  useEffect(() => {
    setLocalSize(photoSettings.size);
  }, [photoSettings.size]);

  const handleResize = useCallback(
    (deltaWidth: number, deltaHeight: number) => {
      const scaledDeltaW = pxToMm(deltaWidth / scale);
      const scaledDeltaH = pxToMm(deltaHeight / scale);

      const newWidth = Math.max(20, Math.min(100, localSize.width + scaledDeltaW));
      const newHeight = Math.max(20, Math.min(100, localSize.height + scaledDeltaH));

      setLocalSize({ width: newWidth, height: newHeight });
    },
    [localSize, scale]
  );

  const handleResizeEnd = useCallback(() => {
    setPhotoSize(localSize.width, localSize.height);
  }, [localSize, setPhotoSize]);

  const style: React.CSSProperties = {
    position: 'absolute',
    left: mmToPx(photoSettings.position.x) * scale,
    top: mmToPx(photoSettings.position.y) * scale,
    width: mmToPx(localSize.width) * scale,
    height: mmToPx(localSize.height) * scale,
    transform: CSS.Translate.toString(transform),
    zIndex: photoSettings.zIndex,
    cursor: isDragging ? 'grabbing' : 'grab',
    touchAction: 'none',
  };

  const getShapeStyles = (): React.CSSProperties => {
    switch (photoSettings.shape) {
      case 'circle':
        return { borderRadius: '50%' };
      case 'rounded':
        return { borderRadius: '12px' };
      case 'square':
      default:
        return { borderRadius: '0' };
    }
  };

  const photoStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    border: `${photoSettings.borderWidth}px solid ${photoSettings.borderColor}`,
    ...getShapeStyles(),
  };

  if (!photoUrl) {
    return (
      <div
        ref={setNodeRef}
        style={{ ...style, ...getShapeStyles() }}
        className={`flex items-center justify-center bg-gray-100 border-2 border-dashed border-gray-300 ${
          isSelected ? 'ring-2 ring-blue-500' : ''
        }`}
        onClick={onSelect}
      >
        <span className="text-gray-400 text-xs text-center px-2">Foto Ekle</span>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative ${isSelected ? 'ring-2 ring-blue-500 ring-offset-2' : ''}`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
      {...listeners}
      {...attributes}
    >
      <img src={photoUrl} alt="CV Photo" style={photoStyle} draggable={false} />
      {isSelected && (
        <ResizeHandles
          onResize={handleResize}
          onResizeEnd={handleResizeEnd}
          minWidth={20}
          minHeight={20}
          maxWidth={100}
          maxHeight={100}
          aspectRatio={1}
        />
      )}
    </div>
  );
}

export default DraggablePhoto;
