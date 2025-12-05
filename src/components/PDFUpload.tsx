'use client';

import { useState, useRef, useCallback } from 'react';
import { UploadState, ExtractPDFResult } from '@/types';
import { translations } from '@/lib/translations';
import type { Language } from '@/types';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

interface PDFUploadProps {
  language: Language;
  onTextExtracted: (text: string) => void;
  onError: (error: string) => void;
}

export default function PDFUpload({ language, onTextExtracted, onError }: PDFUploadProps) {
  const t = translations[language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadState, setUploadState] = useState<UploadState>({
    status: 'idle',
    fileName: null,
    fileSize: null,
    extractedText: null,
    error: null,
  });

  const [isDragging, setIsDragging] = useState(false);

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const validateFile = (file: File): string | null => {
    // Check file type
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      return t.pdfErrorInvalidType;
    }
    // Check file size
    if (file.size > MAX_FILE_SIZE) {
      return t.pdfErrorTooLarge;
    }
    return null;
  };

  const processFile = async (file: File) => {
    // Validate file
    const validationError = validateFile(file);
    if (validationError) {
      setUploadState({
        status: 'error',
        fileName: file.name,
        fileSize: file.size,
        extractedText: null,
        error: validationError,
      });
      onError(validationError);
      return;
    }

    // Set selected state
    setUploadState({
      status: 'uploading',
      fileName: file.name,
      fileSize: file.size,
      extractedText: null,
      error: null,
    });

    try {
      // Create FormData and send to API
      const formData = new FormData();
      formData.append('file', file);

      setUploadState(prev => ({ ...prev, status: 'processing' }));

      const response = await fetch('/api/extract-pdf', {
        method: 'POST',
        body: formData,
      });

      const result: ExtractPDFResult = await response.json();

      if (result.success) {
        setUploadState({
          status: 'success',
          fileName: file.name,
          fileSize: file.size,
          extractedText: result.text,
          error: null,
        });
        onTextExtracted(result.text);
      } else {
        const errorMessage = getErrorMessage(result.code, result.error);
        setUploadState({
          status: 'error',
          fileName: file.name,
          fileSize: file.size,
          extractedText: null,
          error: errorMessage,
        });
        onError(errorMessage);
      }
    } catch (err) {
      const errorMessage = t.pdfErrorGeneric;
      setUploadState({
        status: 'error',
        fileName: file.name,
        fileSize: file.size,
        extractedText: null,
        error: errorMessage,
      });
      onError(errorMessage);
    }
  };

  const getErrorMessage = (code: string | undefined, fallback: string): string => {
    switch (code) {
      case 'INVALID_FILE_TYPE':
        return t.pdfErrorInvalidType;
      case 'FILE_TOO_LARGE':
        return t.pdfErrorTooLarge;
      case 'ENCRYPTED_PDF':
        return t.pdfErrorEncrypted;
      case 'NO_TEXT_CONTENT':
        return t.pdfErrorNoText;
      case 'CORRUPTED_FILE':
        return t.pdfErrorCorrupted;
      default:
        return fallback || t.pdfErrorGeneric;
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      processFile(files[0]);
    }
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = () => {
    setUploadState({
      status: 'idle',
      fileName: null,
      fileSize: null,
      extractedText: null,
      error: null,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const isProcessing = uploadState.status === 'uploading' || uploadState.status === 'processing';

  return (
    <div className="w-full">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Drop zone */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
          ${isDragging
            ? 'border-blue-500 bg-blue-500/10'
            : uploadState.status === 'error'
              ? 'border-red-500 bg-red-500/10'
              : uploadState.status === 'success'
                ? 'border-green-500 bg-green-500/10'
                : 'border-slate-600 hover:border-slate-500 bg-slate-700/50'
          }
        `}
        onClick={!isProcessing ? handleButtonClick : undefined}
      >
        {isProcessing ? (
          // Processing state
          <div className="flex flex-col items-center gap-3">
            <svg
              className="animate-spin h-10 w-10 text-blue-500"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <p className="text-slate-300">{t.pdfProcessing}</p>
            {uploadState.fileName && (
              <p className="text-sm text-slate-400">{uploadState.fileName}</p>
            )}
          </div>
        ) : uploadState.status === 'success' ? (
          // Success state
          <div className="flex flex-col items-center gap-3">
            <svg className="w-10 h-10 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p className="text-green-400">{t.pdfExtracted}</p>
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
              </svg>
              <span>{uploadState.fileName}</span>
              <span>({formatFileSize(uploadState.fileSize || 0)})</span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveFile();
              }}
              className="mt-2 text-sm text-slate-400 hover:text-red-400 transition-colors"
            >
              {t.pdfRemoveFile}
            </button>
          </div>
        ) : uploadState.status === 'error' ? (
          // Error state
          <div className="flex flex-col items-center gap-3">
            <svg className="w-10 h-10 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p className="text-red-400">{uploadState.error}</p>
            {uploadState.fileName && (
              <p className="text-sm text-slate-400">{uploadState.fileName}</p>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleRemoveFile();
              }}
              className="mt-2 text-sm text-slate-400 hover:text-blue-400 transition-colors"
            >
              {t.pdfSelectFile}
            </button>
          </div>
        ) : (
          // Idle state
          <div className="flex flex-col items-center gap-3">
            <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <div>
              <p className="text-slate-300 font-medium">{t.pdfUploadTitle}</p>
              <p className="text-sm text-slate-400 mt-1">{t.pdfUploadDescription}</p>
            </div>
            <button
              type="button"
              className="mt-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                handleButtonClick();
              }}
            >
              {t.pdfSelectFile}
            </button>
            <p className="text-xs text-slate-500">{t.pdfMaxSize}</p>
          </div>
        )}
      </div>
    </div>
  );
}
