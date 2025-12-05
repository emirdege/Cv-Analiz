'use client';

import { useState, useCallback, useMemo } from 'react';
import { Position } from '@/types/visual-editor';
import { GRID_SIZE_MM, SNAP_THRESHOLD_PX, A4_WIDTH_MM, A4_HEIGHT_MM, mmToPx, pxToMm } from '@/lib/visual-editor-utils';

interface SnapGuide {
  type: 'horizontal' | 'vertical';
  position: number;
  label?: string;
}

interface UseSnapToGridOptions {
  gridSize?: number;
  snapThreshold?: number;
  enableSnap?: boolean;
  guides?: SnapGuide[];
}

interface UseSnapToGridReturn {
  snapPosition: (position: Position) => Position;
  activeGuides: SnapGuide[];
  isSnapping: boolean;
  setSnapping: (snapping: boolean) => void;
}

export function useSnapToGrid(options: UseSnapToGridOptions = {}): UseSnapToGridReturn {
  const {
    gridSize = GRID_SIZE_MM,
    snapThreshold = SNAP_THRESHOLD_PX,
    enableSnap = true,
    guides = [],
  } = options;

  const [isSnapping, setSnapping] = useState(false);
  const [activeGuides, setActiveGuides] = useState<SnapGuide[]>([]);

  // Default guides: center lines
  const defaultGuides = useMemo<SnapGuide[]>(() => [
    { type: 'vertical', position: A4_WIDTH_MM / 2, label: 'Center' },
    { type: 'horizontal', position: A4_HEIGHT_MM / 2, label: 'Middle' },
  ], []);

  const allGuides = useMemo(() => [...defaultGuides, ...guides], [defaultGuides, guides]);

  const snapPosition = useCallback(
    (position: Position): Position => {
      if (!enableSnap) {
        setActiveGuides([]);
        return position;
      }

      let snappedX = position.x;
      let snappedY = position.y;
      const newActiveGuides: SnapGuide[] = [];
      const thresholdMm = pxToMm(snapThreshold);

      // Check vertical guides
      for (const guide of allGuides.filter((g) => g.type === 'vertical')) {
        if (Math.abs(position.x - guide.position) < thresholdMm) {
          snappedX = guide.position;
          newActiveGuides.push(guide);
          break;
        }
      }

      // Check horizontal guides
      for (const guide of allGuides.filter((g) => g.type === 'horizontal')) {
        if (Math.abs(position.y - guide.position) < thresholdMm) {
          snappedY = guide.position;
          newActiveGuides.push(guide);
          break;
        }
      }

      // If not snapped to guides, snap to grid
      if (snappedX === position.x) {
        snappedX = Math.round(position.x / gridSize) * gridSize;
      }
      if (snappedY === position.y) {
        snappedY = Math.round(position.y / gridSize) * gridSize;
      }

      setActiveGuides(newActiveGuides);

      return { x: snappedX, y: snappedY };
    },
    [enableSnap, gridSize, snapThreshold, allGuides]
  );

  return {
    snapPosition,
    activeGuides,
    isSnapping,
    setSnapping,
  };
}

export default useSnapToGrid;
