'use client';

import React, { useCallback, useRef, useState } from 'react';
import { UserPhoto, generateEditorId } from '@/types/cv-editor';
import { Language } from '@/lib/translations';

interface PhotoUploaderProps {
  photo: UserPhoto | null;
  onPhotoChange: (photo: UserPhoto | null) => void;
  language: Language;
}

const LABELS = {
  tr: {
    uploadPhoto: 'Fotoğraf Yükle',
    changePhoto: 'Fotoğrafı Değiştir',
    removePhoto: 'Fotoğrafı Kaldır',
    dragDrop: 'Sürükle bırak veya tıkla',
    maxSize: 'Maks. 5MB, JPG/PNG',
    uploading: 'Yükleniyor...',
    errorSize: 'Dosya boyutu 5MB\'dan küçük olmalı',
    errorType: 'Sadece JPG ve PNG dosyaları kabul edilir',
  },
  en: {
    uploadPhoto: 'Upload Photo',
    changePhoto: 'Change Photo',
    removePhoto: 'Remove Photo',
    dragDrop: 'Drag & drop or click',
    maxSize: 'Max 5MB, JPG/PNG',
    uploading: 'Uploading...',
    errorSize: 'File size must be less than 5MB',
    errorType: 'Only JPG and PNG files are accepted',
  },
};

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

export function PhotoUploader({ photo, onPhotoChange, language }: PhotoUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const labels = LABELS[language];

  const processFile = useCallback(async (file: File) => {
    setError(null);
    setIsLoading(true);

    try {
      // Validate file type
      if (!ACCEPTED_TYPES.includes(file.type)) {
        setError(labels.errorType);
        setIsLoading(false);
        return;
      }

      // Validate file size
      if (file.size > MAX_FILE_SIZE) {
        setError(labels.errorSize);
        setIsLoading(false);
        return;
      }

      // Read file as data URL
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;

        // Create image to get dimensions
        const img = new Image();
        img.onload = () => {
          const newPhoto: UserPhoto = {
            id: generateEditorId(),
            originalDataUrl: dataUrl,
            croppedDataUrl: dataUrl, // For now, use original as cropped
            cropSettings: null,
            width: img.width,
            height: img.height,
          };

          onPhotoChange(newPhoto);
          setIsLoading(false);
        };
        img.onerror = () => {
          setError('Failed to load image');
          setIsLoading(false);
        };
        img.src = dataUrl;
      };
      reader.onerror = () => {
        setError('Failed to read file');
        setIsLoading(false);
      };
      reader.readAsDataURL(file);
    } catch {
      setError('An error occurred');
      setIsLoading(false);
    }
  }, [labels, onPhotoChange]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  }, [processFile]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  }, [processFile]);

  const handleClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleRemove = useCallback(() => {
    onPhotoChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onPhotoChange]);

  return (
    <div className="space-y-3">
      {photo ? (
        // Photo preview
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={photo.croppedDataUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-slate-600"
            />
            <button
              onClick={handleRemove}
              className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white transition-colors"
              title={labels.removePhoto}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="flex-1">
            <button
              onClick={handleClick}
              className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white text-sm rounded-lg transition-colors"
            >
              {labels.changePhoto}
            </button>
          </div>
        </div>
      ) : (
        // Upload area
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-all
            ${isDragging
              ? 'border-blue-500 bg-blue-500/10'
              : 'border-slate-600 hover:border-slate-500 hover:bg-slate-700/50'
            }
            ${isLoading ? 'opacity-50 cursor-wait' : ''}
          `}
        >
          {isLoading ? (
            <div className="flex flex-col items-center gap-2">
              <svg className="w-8 h-8 text-slate-400 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span className="text-slate-400 text-sm">{labels.uploading}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <svg className="w-10 h-10 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <p className="text-white text-sm font-medium">{labels.uploadPhoto}</p>
                <p className="text-slate-500 text-xs">{labels.dragDrop}</p>
              </div>
              <p className="text-slate-600 text-xs">{labels.maxSize}</p>
            </div>
          )}
        </div>
      )}

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Error message */}
      {error && (
        <p className="text-red-400 text-sm flex items-center gap-1">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default PhotoUploader;
