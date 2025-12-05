'use client';

import React, { useCallback, useRef, useEffect } from 'react';

interface ResizeHandlesProps {
  onResize: (deltaWidth: number, deltaHeight: number, handle: HandlePosition) => void;
  onResizeStart?: () => void;
  onResizeEnd?: () => void;
  minWidth?: number;
  minHeight?: number;
  maxWidth?: number;
  maxHeight?: number;
  aspectRatio?: number;
  disabled?: boolean;
}

type HandlePosition = 'tl' | 't' | 'tr' | 'r' | 'br' | 'b' | 'bl' | 'l';

const handleStyles: Record<HandlePosition, React.CSSProperties> = {
  tl: { top: -4, left: -4, cursor: 'nw-resize' },
  t: { top: -4, left: '50%', transform: 'translateX(-50%)', cursor: 'n-resize' },
  tr: { top: -4, right: -4, cursor: 'ne-resize' },
  r: { top: '50%', right: -4, transform: 'translateY(-50%)', cursor: 'e-resize' },
  br: { bottom: -4, right: -4, cursor: 'se-resize' },
  b: { bottom: -4, left: '50%', transform: 'translateX(-50%)', cursor: 's-resize' },
  bl: { bottom: -4, left: -4, cursor: 'sw-resize' },
  l: { top: '50%', left: -4, transform: 'translateY(-50%)', cursor: 'w-resize' },
};

export function ResizeHandles({
  onResize,
  onResizeStart,
  onResizeEnd,
  minWidth = 20,
  minHeight = 20,
  maxWidth = 200,
  maxHeight = 200,
  aspectRatio,
  disabled = false,
}: ResizeHandlesProps) {
  const isDragging = useRef(false);
  const startPos = useRef({ x: 0, y: 0 });
  const activeHandle = useRef<HandlePosition | null>(null);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent, handle: HandlePosition) => {
      if (disabled) return;
      e.preventDefault();
      e.stopPropagation();
      isDragging.current = true;
      startPos.current = { x: e.clientX, y: e.clientY };
      activeHandle.current = handle;
      onResizeStart?.();
    },
    [disabled, onResizeStart]
  );

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current || !activeHandle.current) return;

      const deltaX = e.clientX - startPos.current.x;
      const deltaY = e.clientY - startPos.current.y;
      startPos.current = { x: e.clientX, y: e.clientY };

      let deltaWidth = 0;
      let deltaHeight = 0;

      switch (activeHandle.current) {
        case 'tl':
          deltaWidth = -deltaX;
          deltaHeight = -deltaY;
          break;
        case 't':
          deltaHeight = -deltaY;
          break;
        case 'tr':
          deltaWidth = deltaX;
          deltaHeight = -deltaY;
          break;
        case 'r':
          deltaWidth = deltaX;
          break;
        case 'br':
          deltaWidth = deltaX;
          deltaHeight = deltaY;
          break;
        case 'b':
          deltaHeight = deltaY;
          break;
        case 'bl':
          deltaWidth = -deltaX;
          deltaHeight = deltaY;
          break;
        case 'l':
          deltaWidth = -deltaX;
          break;
      }

      if (aspectRatio) {
        if (Math.abs(deltaWidth) > Math.abs(deltaHeight)) {
          deltaHeight = deltaWidth / aspectRatio;
        } else {
          deltaWidth = deltaHeight * aspectRatio;
        }
      }

      onResize(deltaWidth, deltaHeight, activeHandle.current);
    };

    const handleMouseUp = () => {
      if (isDragging.current) {
        isDragging.current = false;
        activeHandle.current = null;
        onResizeEnd?.();
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [onResize, onResizeEnd, aspectRatio]);

  if (disabled) return null;

  return (
    <>
      {(Object.keys(handleStyles) as HandlePosition[]).map((handle) => (
        <div
          key={handle}
          className="absolute w-2 h-2 bg-blue-500 border border-white rounded-sm z-50 hover:bg-blue-600"
          style={{
            ...handleStyles[handle],
            position: 'absolute',
          }}
          onMouseDown={(e) => handleMouseDown(e, handle)}
        />
      ))}
    </>
  );
}

export default ResizeHandles;
