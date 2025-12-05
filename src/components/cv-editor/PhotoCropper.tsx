'use client';

import React, { useCallback, useRef, useState, useEffect } from 'react';
import { UserPhoto, CropSettings } from '@/types/cv-editor';
import { Language } from '@/lib/translations';

interface PhotoCropperProps {
  photo: UserPhoto;
  onSave: (croppedDataUrl: string, cropSettings: CropSettings) => void;
  onCancel: () => void;
  language: Language;
}

const LABELS = {
  tr: {
    title: 'Fotoğrafı Düzenle',
    save: 'Kaydet',
    cancel: 'İptal',
    reset: 'Sıfırla',
    zoomIn: 'Yakınlaştır',
    zoomOut: 'Uzaklaştır',
    tip: 'Köşelerden sürükleyerek boyutlandırın, fotoğrafı sürükleyerek konumlandırın',
  },
  en: {
    title: 'Edit Photo',
    save: 'Save',
    cancel: 'Cancel',
    reset: 'Reset',
    zoomIn: 'Zoom In',
    zoomOut: 'Zoom Out',
    tip: 'Drag corners to resize, drag photo to reposition',
  },
};

export function PhotoCropper({ photo, onSave, onCancel, language }: PhotoCropperProps) {
  const labels = LABELS[language];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Crop area state (relative to container)
  const [cropArea, setCropArea] = useState({
    x: 50,
    y: 50,
    size: 200, // Square crop for profile photos
  });

  const [zoom, setZoom] = useState(1);
  const [imageOffset, setImageOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [resizeCorner, setResizeCorner] = useState<string | null>(null);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);

  // Load image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageElement(img);
      // Center the crop area
      const containerWidth = 400;
      const containerHeight = 400;
      const size = Math.min(containerWidth, containerHeight) * 0.6;
      setCropArea({
        x: (containerWidth - size) / 2,
        y: (containerHeight - size) / 2,
        size,
      });
    };
    img.src = photo.originalDataUrl;
  }, [photo.originalDataUrl]);

  // Draw canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !imageElement) return;

    const containerWidth = 400;
    const containerHeight = 400;
    canvas.width = containerWidth;
    canvas.height = containerHeight;

    // Clear canvas
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, containerWidth, containerHeight);

    // Calculate image dimensions to fit
    const imgAspect = imageElement.width / imageElement.height;
    let drawWidth, drawHeight;

    if (imgAspect > 1) {
      drawWidth = containerWidth * zoom;
      drawHeight = (containerWidth / imgAspect) * zoom;
    } else {
      drawHeight = containerHeight * zoom;
      drawWidth = (containerHeight * imgAspect) * zoom;
    }

    const drawX = (containerWidth - drawWidth) / 2 + imageOffset.x;
    const drawY = (containerHeight - drawHeight) / 2 + imageOffset.y;

    // Draw image
    ctx.drawImage(imageElement, drawX, drawY, drawWidth, drawHeight);

    // Draw dark overlay
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, containerWidth, containerHeight);

    // Clear crop area (show image)
    ctx.save();
    ctx.beginPath();
    ctx.arc(
      cropArea.x + cropArea.size / 2,
      cropArea.y + cropArea.size / 2,
      cropArea.size / 2,
      0,
      Math.PI * 2
    );
    ctx.clip();
    ctx.drawImage(imageElement, drawX, drawY, drawWidth, drawHeight);
    ctx.restore();

    // Draw crop border
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(
      cropArea.x + cropArea.size / 2,
      cropArea.y + cropArea.size / 2,
      cropArea.size / 2,
      0,
      Math.PI * 2
    );
    ctx.stroke();

    // Draw corner handles
    const corners = [
      { x: cropArea.x, y: cropArea.y },
      { x: cropArea.x + cropArea.size, y: cropArea.y },
      { x: cropArea.x, y: cropArea.y + cropArea.size },
      { x: cropArea.x + cropArea.size, y: cropArea.y + cropArea.size },
    ];

    corners.forEach((corner) => {
      ctx.fillStyle = '#3b82f6';
      ctx.beginPath();
      ctx.arc(corner.x, corner.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(corner.x, corner.y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [imageElement, cropArea, zoom, imageOffset]);

  // Get mouse position relative to canvas
  const getMousePos = useCallback((e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  }, []);

  // Check if point is near a corner
  const getNearCorner = useCallback((x: number, y: number) => {
    const corners = [
      { name: 'tl', x: cropArea.x, y: cropArea.y },
      { name: 'tr', x: cropArea.x + cropArea.size, y: cropArea.y },
      { name: 'bl', x: cropArea.x, y: cropArea.y + cropArea.size },
      { name: 'br', x: cropArea.x + cropArea.size, y: cropArea.y + cropArea.size },
    ];

    for (const corner of corners) {
      const dist = Math.sqrt((x - corner.x) ** 2 + (y - corner.y) ** 2);
      if (dist < 15) return corner.name;
    }
    return null;
  }, [cropArea]);

  // Check if point is inside crop area
  const isInsideCrop = useCallback((x: number, y: number) => {
    const centerX = cropArea.x + cropArea.size / 2;
    const centerY = cropArea.y + cropArea.size / 2;
    const dist = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
    return dist < cropArea.size / 2;
  }, [cropArea]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const pos = getMousePos(e);
    const corner = getNearCorner(pos.x, pos.y);

    if (corner) {
      setIsResizing(true);
      setResizeCorner(corner);
      setDragStart(pos);
    } else if (isInsideCrop(pos.x, pos.y)) {
      setIsDragging(true);
      setDragStart(pos);
    }
  }, [getMousePos, getNearCorner, isInsideCrop]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const pos = getMousePos(e);

    if (isResizing && resizeCorner) {
      const dx = pos.x - dragStart.x;
      const dy = pos.y - dragStart.y;

      // Calculate new size based on corner being dragged
      let newSize = cropArea.size;
      let newX = cropArea.x;
      let newY = cropArea.y;

      const delta = Math.max(Math.abs(dx), Math.abs(dy));
      const sign = (resizeCorner === 'br' || (resizeCorner === 'tr' && dx > 0) || (resizeCorner === 'bl' && dy > 0)) ? 1 : -1;

      if (resizeCorner === 'br') {
        newSize = Math.max(50, cropArea.size + delta * sign);
      } else if (resizeCorner === 'tl') {
        newSize = Math.max(50, cropArea.size - delta * sign);
        newX = cropArea.x + (cropArea.size - newSize);
        newY = cropArea.y + (cropArea.size - newSize);
      } else if (resizeCorner === 'tr') {
        newSize = Math.max(50, cropArea.size + dx);
        newY = cropArea.y - (newSize - cropArea.size);
      } else if (resizeCorner === 'bl') {
        newSize = Math.max(50, cropArea.size + dy);
        newX = cropArea.x - (newSize - cropArea.size);
      }

      // Keep within bounds
      newSize = Math.min(newSize, 350);
      newX = Math.max(0, Math.min(newX, 400 - newSize));
      newY = Math.max(0, Math.min(newY, 400 - newSize));

      setCropArea({ x: newX, y: newY, size: newSize });
      setDragStart(pos);
    } else if (isDragging) {
      const dx = pos.x - dragStart.x;
      const dy = pos.y - dragStart.y;

      setCropArea(prev => ({
        ...prev,
        x: Math.max(0, Math.min(prev.x + dx, 400 - prev.size)),
        y: Math.max(0, Math.min(prev.y + dy, 400 - prev.size)),
      }));
      setDragStart(pos);
    }

    // Update cursor
    const canvas = canvasRef.current;
    if (canvas) {
      const corner = getNearCorner(pos.x, pos.y);
      if (corner === 'tl' || corner === 'br') {
        canvas.style.cursor = 'nwse-resize';
      } else if (corner === 'tr' || corner === 'bl') {
        canvas.style.cursor = 'nesw-resize';
      } else if (isInsideCrop(pos.x, pos.y)) {
        canvas.style.cursor = 'move';
      } else {
        canvas.style.cursor = 'default';
      }
    }
  }, [isResizing, isDragging, resizeCorner, dragStart, cropArea, getMousePos, getNearCorner, isInsideCrop]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setIsResizing(false);
    setResizeCorner(null);
  }, []);

  const handleZoom = useCallback((direction: 'in' | 'out') => {
    setZoom(prev => {
      if (direction === 'in') return Math.min(3, prev + 0.1);
      return Math.max(0.5, prev - 0.1);
    });
  }, []);

  const handleReset = useCallback(() => {
    setZoom(1);
    setImageOffset({ x: 0, y: 0 });
    setCropArea({ x: 100, y: 100, size: 200 });
  }, []);

  const handleSave = useCallback(() => {
    if (!imageElement) return;

    // Create a new canvas for the cropped result
    const outputCanvas = document.createElement('canvas');
    const outputSize = 300; // Output size
    outputCanvas.width = outputSize;
    outputCanvas.height = outputSize;
    const ctx = outputCanvas.getContext('2d');
    if (!ctx) return;

    // Calculate source coordinates from the original image
    const containerWidth = 400;
    const containerHeight = 400;
    const imgAspect = imageElement.width / imageElement.height;

    let drawWidth, drawHeight;
    if (imgAspect > 1) {
      drawWidth = containerWidth * zoom;
      drawHeight = (containerWidth / imgAspect) * zoom;
    } else {
      drawHeight = containerHeight * zoom;
      drawWidth = (containerHeight * imgAspect) * zoom;
    }

    const drawX = (containerWidth - drawWidth) / 2 + imageOffset.x;
    const drawY = (containerHeight - drawHeight) / 2 + imageOffset.y;

    // Map crop area to original image coordinates
    const scaleX = imageElement.width / drawWidth;
    const scaleY = imageElement.height / drawHeight;

    const srcX = (cropArea.x - drawX) * scaleX;
    const srcY = (cropArea.y - drawY) * scaleY;
    const srcSize = cropArea.size * scaleX;

    // Draw circular crop
    ctx.beginPath();
    ctx.arc(outputSize / 2, outputSize / 2, outputSize / 2, 0, Math.PI * 2);
    ctx.clip();

    ctx.drawImage(
      imageElement,
      srcX,
      srcY,
      srcSize,
      srcSize,
      0,
      0,
      outputSize,
      outputSize
    );

    const croppedDataUrl = outputCanvas.toDataURL('image/png');
    const cropSettings: CropSettings = {
      x: srcX,
      y: srcY,
      width: srcSize,
      height: srcSize,
      aspect: 1,
    };

    onSave(croppedDataUrl, cropSettings);
  }, [imageElement, cropArea, zoom, imageOffset, onSave]);

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
      <div className="bg-slate-800 rounded-xl p-6 max-w-lg w-full mx-4">
        <h3 className="text-lg font-semibold text-white mb-4">{labels.title}</h3>

        {/* Canvas */}
        <div
          ref={containerRef}
          className="relative bg-slate-900 rounded-lg overflow-hidden mb-4"
          style={{ width: 400, height: 400, margin: '0 auto' }}
        >
          <canvas
            ref={canvasRef}
            width={400}
            height={400}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="block"
          />
        </div>

        {/* Tip */}
        <p className="text-slate-400 text-sm text-center mb-4">{labels.tip}</p>

        {/* Zoom Controls */}
        <div className="flex items-center justify-center gap-4 mb-4">
          <button
            onClick={() => handleZoom('out')}
            className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
            title={labels.zoomOut}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <span className="text-white text-sm w-16 text-center">{Math.round(zoom * 100)}%</span>
          <button
            onClick={() => handleZoom('in')}
            className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white transition-colors"
            title={labels.zoomIn}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white text-sm transition-colors"
          >
            {labels.reset}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors"
          >
            {labels.cancel}
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            {labels.save}
          </button>
        </div>
      </div>
    </div>
  );
}

export default PhotoCropper;
