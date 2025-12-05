'use client';

import React from 'react';
import { CVTemplate } from '@/types/cv-editor';
import { TEMPLATES, getTemplateName, getTemplateDescription } from '@/lib/templates';
import { Language } from '@/lib/translations';

interface TemplateSelectorProps {
  selectedTemplateId: string;
  onSelectTemplate: (templateId: string) => void;
  language: Language;
}

export function TemplateSelector({
  selectedTemplateId,
  onSelectTemplate,
  language,
}: TemplateSelectorProps) {

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {TEMPLATES.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          isSelected={template.id === selectedTemplateId}
          language={language}
          onSelect={() => onSelectTemplate(template.id)}
        />
      ))}
    </div>
  );
}

interface TemplateCardProps {
  template: CVTemplate;
  isSelected: boolean;
  language: 'tr' | 'en';
  onSelect: () => void;
}

function TemplateCard({ template, isSelected, language, onSelect }: TemplateCardProps) {
  const name = getTemplateName(template, language);
  const description = getTemplateDescription(template, language);

  return (
    <button
      onClick={onSelect}
      className={`
        group relative flex flex-col rounded-lg border-2 overflow-hidden transition-all duration-200
        ${isSelected
          ? 'border-primary ring-2 ring-primary/20 shadow-lg'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
        }
      `}
    >
      {/* Thumbnail */}
      <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden">
        <TemplateThumbnail template={template} />
        {isSelected && (
          <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="p-3 text-left">
        <h3 className={`font-semibold text-sm ${isSelected ? 'text-primary' : 'text-gray-900'}`}>
          {name}
        </h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-2">
          {description}
        </p>
      </div>
    </button>
  );
}

interface TemplateThumbnailProps {
  template: CVTemplate;
}

function TemplateThumbnail({ template }: TemplateThumbnailProps) {
  const { colorScheme, layout, photoPosition } = template;

  // Generate mini preview based on template properties
  return (
    <div className="w-full h-full p-2 flex flex-col" style={{ backgroundColor: colorScheme.background }}>
      {/* Header area */}
      {layout === 'sidebar-left' || layout === 'sidebar-right' ? (
        <div className="flex h-full gap-1">
          {/* Sidebar */}
          <div
            className={`w-1/3 rounded ${layout === 'sidebar-right' ? 'order-2' : ''}`}
            style={{ backgroundColor: colorScheme.primary }}
          >
            {photoPosition === 'sidebar' && (
              <div className="w-6 h-6 mx-auto mt-2 rounded-full bg-white/30" />
            )}
            <div className="mt-2 px-1 space-y-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="h-1 rounded"
                  style={{ backgroundColor: 'rgba(255,255,255,0.3)', width: `${70 - i * 10}%` }}
                />
              ))}
            </div>
          </div>
          {/* Main content */}
          <div className="flex-1 space-y-2 py-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-1">
                <div
                  className="h-1.5 rounded"
                  style={{ backgroundColor: colorScheme.primary, width: '60%' }}
                />
                <div className="space-y-0.5">
                  {[...Array(2)].map((_, j) => (
                    <div
                      key={j}
                      className="h-1 rounded"
                      style={{ backgroundColor: colorScheme.accent, width: `${90 - j * 15}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : layout === 'two-column' ? (
        <>
          {/* Header with centered photo */}
          <div
            className="h-1/4 rounded mb-2 flex flex-col items-center justify-center"
            style={{ backgroundColor: colorScheme.primary }}
          >
            {photoPosition === 'top-center' && (
              <div className="w-6 h-6 rounded-full bg-white/30 mb-1" />
            )}
            <div className="w-12 h-1 rounded bg-white/50" />
          </div>
          {/* Two columns */}
          <div className="flex gap-1 flex-1">
            {[0, 1].map((col) => (
              <div key={col} className="flex-1 space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="space-y-1">
                    <div
                      className="h-1 rounded"
                      style={{ backgroundColor: colorScheme.primary, width: '70%' }}
                    />
                    <div
                      className="h-0.5 rounded"
                      style={{ backgroundColor: colorScheme.accent }}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </>
      ) : (
        // Single column
        <>
          {/* Header */}
          <div className="flex items-start gap-2 mb-2 pb-2 border-b" style={{ borderColor: colorScheme.primary }}>
            <div className="flex-1">
              <div
                className="h-2 rounded mb-1"
                style={{ backgroundColor: colorScheme.text, width: '70%' }}
              />
              <div className="space-y-0.5">
                <div className="h-1 rounded" style={{ backgroundColor: colorScheme.accent, width: '50%' }} />
              </div>
            </div>
            {photoPosition === 'top-right' && (
              <div
                className="w-6 h-6 rounded-full"
                style={{ backgroundColor: colorScheme.accent }}
              />
            )}
          </div>
          {/* Sections */}
          <div className="space-y-2 flex-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="space-y-1">
                <div
                  className="h-1.5 rounded"
                  style={{ backgroundColor: colorScheme.primary, width: '50%' }}
                />
                <div className="space-y-0.5">
                  {[...Array(2)].map((_, j) => (
                    <div
                      key={j}
                      className="h-1 rounded"
                      style={{ backgroundColor: colorScheme.accent, width: `${95 - j * 10}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default TemplateSelector;
