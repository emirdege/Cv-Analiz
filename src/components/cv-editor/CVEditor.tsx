'use client';

import React, { useState, useCallback } from 'react';
import { EditorProvider, useEditor } from '@/contexts/EditorContext';
import { TemplateSelector } from './TemplateSelector';
import { TemplatePreview } from './TemplatePreview';
import { PhotoUploader } from './PhotoUploader';
import { PhotoCropper } from './PhotoCropper';
import { ContentEditor } from './ContentEditor';
import { VisualEditor } from './visual/VisualEditor';
import { OptimizedCV } from '@/types/cv-optimizer';
import { UserPhoto, CropSettings } from '@/types/cv-editor';
import { Language, translations } from '@/lib/translations';
import { getTemplate } from '@/lib/templates';

interface CVEditorProps {
  optimizedCV: OptimizedCV;
  language: Language;
  onBack?: () => void;
}

type TabType = 'templates' | 'content' | 'photo' | 'visual';

const TAB_LABELS = {
  tr: {
    templates: 'Sablonlar',
    content: 'Icerik',
    photo: 'Fotograf',
    visual: 'Gorsel Duzenle',
  },
  en: {
    templates: 'Templates',
    content: 'Content',
    photo: 'Photo',
    visual: 'Visual Editor',
  },
};

function CVEditorContent({ language, onBack }: Omit<CVEditorProps, 'optimizedCV'>) {
  const {
    editableCV,
    setTemplate,
    setPhoto,
    canUndo,
    canRedo,
    undo,
    redo,
    reset,
  } = useEditor();

  const [activeTab, setActiveTab] = useState<TabType>('templates');
  const [showPanel, setShowPanel] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [showCropper, setShowCropper] = useState(false);
  const t = translations[language];
  const tabLabels = TAB_LABELS[language];

  const currentTemplate = getTemplate(editableCV.selectedTemplateId);

  const handleTemplateSelect = useCallback((templateId: string) => {
    setTemplate(templateId);
  }, [setTemplate]);

  const handlePhotoChange = useCallback((photo: UserPhoto | null) => {
    setPhoto(photo);
  }, [setPhoto]);

  const handleCropSave = useCallback((croppedDataUrl: string, cropSettings: CropSettings) => {
    if (editableCV.userPhoto) {
      setPhoto({
        ...editableCV.userPhoto,
        croppedDataUrl,
        cropSettings,
      });
    }
    setShowCropper(false);
  }, [editableCV.userPhoto, setPhoto]);

  // Download PDF with selected template
  const handleDownloadPdf = useCallback(async () => {
    setIsDownloading(true);
    setDownloadError(null);

    try {
      const response = await fetch('/api/generate-template-pdf', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ editableCV }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || t.downloadError);
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;

      // Get filename from Content-Disposition header or generate one
      const contentDisposition = response.headers.get('Content-Disposition');
      let filename = `CV_${editableCV.selectedTemplateId}.pdf`;
      if (contentDisposition) {
        const match = contentDisposition.match(/filename="(.+)"/);
        if (match) {
          filename = match[1];
        }
      }

      a.download = filename;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (err) {
      console.error('PDF download error:', err);
      setDownloadError(err instanceof Error ? err.message : t.downloadError);
    } finally {
      setIsDownloading(false);
    }
  }, [editableCV, t.downloadError]);

  return (
    <div className="flex flex-col h-full min-h-screen">
      {/* Photo Cropper Modal */}
      {showCropper && editableCV.userPhoto && (
        <PhotoCropper
          photo={editableCV.userPhoto}
          onSave={handleCropSave}
          onCancel={() => setShowCropper(false)}
          language={language}
        />
      )}

      {/* Toolbar */}
      <div className="flex items-center justify-between p-4 bg-slate-800 border-b border-slate-700">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              {language === 'tr' ? 'Geri' : 'Back'}
            </button>
          )}
          <h2 className="text-lg font-semibold text-white">
            {language === 'tr' ? 'CV Düzenleyici' : 'CV Editor'}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Undo/Redo */}
          <div className="flex items-center gap-1 mr-2">
            <button
              onClick={undo}
              disabled={!canUndo}
              className={`p-2 rounded-lg transition-colors ${
                canUndo
                  ? 'text-slate-300 hover:text-white hover:bg-slate-700'
                  : 'text-slate-600 cursor-not-allowed'
              }`}
              title={language === 'tr' ? 'Geri Al (Ctrl+Z)' : 'Undo (Ctrl+Z)'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
              </svg>
            </button>
            <button
              onClick={redo}
              disabled={!canRedo}
              className={`p-2 rounded-lg transition-colors ${
                canRedo
                  ? 'text-slate-300 hover:text-white hover:bg-slate-700'
                  : 'text-slate-600 cursor-not-allowed'
              }`}
              title={language === 'tr' ? 'Yinele (Ctrl+Shift+Z)' : 'Redo (Ctrl+Shift+Z)'}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6" />
              </svg>
            </button>
          </div>

          {/* Reset Button */}
          <button
            onClick={reset}
            className="px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 rounded-lg transition-colors"
          >
            {language === 'tr' ? 'Sıfırla' : 'Reset'}
          </button>

          {/* Toggle Panel */}
          <button
            onClick={() => setShowPanel(!showPanel)}
            className={`px-3 py-2 text-sm rounded-lg transition-colors ${
              showPanel
                ? 'bg-blue-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            {language === 'tr' ? 'Panel' : 'Panel'}
          </button>

          {/* Download PDF Button */}
          <button
            onClick={handleDownloadPdf}
            disabled={isDownloading}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
          >
            {isDownloading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {t.downloadingPdf}
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {t.downloadPdf}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error message */}
      {downloadError && (
        <div className="mx-4 mt-4 p-3 bg-red-900/50 border border-red-500 rounded-lg text-red-300 text-sm flex items-center gap-2">
          <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {downloadError}
          <button onClick={() => setDownloadError(null)} className="ml-auto text-red-400 hover:text-red-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Side Panel */}
        {showPanel && (
          <div className="w-96 bg-slate-800 border-r border-slate-700 flex flex-col">
            {/* Tab Navigation */}
            <div className="flex border-b border-slate-700">
              {(['templates', 'content', 'photo', 'visual'] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'text-blue-400 border-b-2 border-blue-400 bg-slate-700/30'
                      : 'text-slate-400 hover:text-slate-300 hover:bg-slate-700/20'
                  }`}
                >
                  {tabLabels[tab]}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Templates Tab */}
              {activeTab === 'templates' && (
                <div className="p-4">
                  <div className="mb-4">
                    <h3 className="text-sm font-medium text-slate-300 mb-1">
                      {language === 'tr' ? 'Şablon Seçin' : 'Select Template'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {language === 'tr'
                        ? 'CV\'niz için profesyonel bir şablon seçin'
                        : 'Choose a professional template for your CV'}
                    </p>
                  </div>
                  <TemplateSelector
                    selectedTemplateId={editableCV.selectedTemplateId}
                    onSelectTemplate={handleTemplateSelect}
                    language={language}
                  />

                  {/* Current Template Info */}
                  {currentTemplate && (
                    <div className="mt-6 p-4 bg-slate-700/50 rounded-lg">
                      <h4 className="text-sm font-medium text-white mb-1">
                        {language === 'tr' ? currentTemplate.nameTr : currentTemplate.nameEn}
                      </h4>
                      <p className="text-xs text-slate-400">
                        {language === 'tr' ? currentTemplate.descriptionTr : currentTemplate.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        <span className="px-2 py-1 text-xs bg-slate-600 text-slate-300 rounded">
                          {currentTemplate.layout === 'single-column'
                            ? (language === 'tr' ? 'Tek Sütun' : 'Single Column')
                            : currentTemplate.layout === 'two-column'
                            ? (language === 'tr' ? 'İki Sütun' : 'Two Column')
                            : currentTemplate.layout === 'sidebar-left'
                            ? (language === 'tr' ? 'Sol Panel' : 'Left Sidebar')
                            : (language === 'tr' ? 'Sağ Panel' : 'Right Sidebar')}
                        </span>
                        {currentTemplate.photoPosition !== 'none' && (
                          <span className="px-2 py-1 text-xs bg-blue-600/30 text-blue-300 rounded">
                            {language === 'tr' ? 'Fotoğraf' : 'Photo'}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Content Tab */}
              {activeTab === 'content' && (
                <ContentEditor language={language} />
              )}

              {/* Photo Tab */}
              {activeTab === 'photo' && (
                <div className="p-4">
                  <h3 className="text-sm font-medium text-slate-300 mb-3">
                    {language === 'tr' ? 'Profil Fotografi' : 'Profile Photo'}
                  </h3>
                  <PhotoUploader
                    photo={editableCV.userPhoto}
                    onPhotoChange={handlePhotoChange}
                    language={language}
                  />

                  {/* Edit Photo Button */}
                  {editableCV.userPhoto && (
                    <button
                      onClick={() => setShowCropper(true)}
                      className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {language === 'tr' ? 'Fotografi Duzenle / Kirp' : 'Edit / Crop Photo'}
                    </button>
                  )}

                  {/* Photo Tips */}
                  <div className="mt-6 p-4 bg-slate-700/30 rounded-lg">
                    <h4 className="text-sm font-medium text-slate-300 mb-2">
                      {language === 'tr' ? 'Ipuclari' : 'Tips'}
                    </h4>
                    <ul className="text-xs text-slate-400 space-y-1">
                      <li>• {language === 'tr' ? 'Profesyonel bir fotograf kullanin' : 'Use a professional photo'}</li>
                      <li>• {language === 'tr' ? 'Yuzunuz net gorunmeli' : 'Your face should be clearly visible'}</li>
                      <li>• {language === 'tr' ? 'Duz bir arka plan tercih edin' : 'Prefer a plain background'}</li>
                      <li>• {language === 'tr' ? 'Kare veya portre format onerilir' : 'Square or portrait format recommended'}</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Visual Editor Tab */}
              {activeTab === 'visual' && (
                <div className="p-4">
                  <h3 className="text-sm font-medium text-slate-300 mb-3">
                    {language === 'tr' ? 'Gorsel Duzenleme' : 'Visual Editing'}
                  </h3>
                  <p className="text-xs text-slate-400 mb-4">
                    {language === 'tr'
                      ? 'Fotografin konumunu, boyutunu ve CV bolumlerinin sirasini duzenleyin.'
                      : 'Edit photo position, size and CV section order.'}
                  </p>
                  <VisualEditor
                    photoUrl={editableCV.userPhoto?.croppedDataUrl || editableCV.userPhoto?.originalDataUrl || null}
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Preview Area */}
        <div className="flex-1 overflow-auto bg-slate-900 p-6">
          <div className="flex justify-center">
            <div className="bg-white shadow-2xl rounded-lg overflow-hidden transform origin-top">
              <TemplatePreview
                editableCV={editableCV}
                language={language}
                scale={0.7}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CVEditor({ optimizedCV, language, onBack }: CVEditorProps) {
  return (
    <EditorProvider initialCV={optimizedCV}>
      <CVEditorContent
        language={language}
        onBack={onBack}
      />
    </EditorProvider>
  );
}

export default CVEditor;
