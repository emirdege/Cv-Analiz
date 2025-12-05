'use client';

import React, { useState, useCallback } from 'react';
import { useEditor, useMergedCV } from '@/contexts/EditorContext';
import { SectionType } from '@/types/cv-editor';
import { Language } from '@/lib/translations';

interface ContentEditorProps {
  language: Language;
}

const LABELS = {
  tr: {
    contact: 'İletişim Bilgileri',
    summary: 'Profesyonel Özet',
    experience: 'İş Deneyimi',
    education: 'Eğitim',
    skills: 'Beceriler',
    projects: 'Projeler',
    certifications: 'Sertifikalar',
    fullName: 'Ad Soyad',
    email: 'E-posta',
    phone: 'Telefon',
    location: 'Konum',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    website: 'Web Sitesi',
    title: 'Pozisyon',
    company: 'Şirket',
    startDate: 'Başlangıç',
    endDate: 'Bitiş',
    bullets: 'Maddeler',
    addBullet: 'Madde Ekle',
    removeBullet: 'Kaldır',
    degree: 'Derece',
    institution: 'Kurum',
    skillName: 'Beceri',
    projectName: 'Proje Adı',
    description: 'Açıklama',
    technologies: 'Teknolojiler',
    certName: 'Sertifika Adı',
    issuer: 'Veren Kurum',
    date: 'Tarih',
    add: 'Ekle',
    remove: 'Sil',
    hide: 'Gizle',
    show: 'Göster',
    present: 'Devam Ediyor',
    save: 'Kaydet',
    cancel: 'İptal',
    editSection: 'Bölümü Düzenle',
    noItems: 'Henüz öğe yok',
  },
  en: {
    contact: 'Contact Information',
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    certifications: 'Certifications',
    fullName: 'Full Name',
    email: 'Email',
    phone: 'Phone',
    location: 'Location',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    website: 'Website',
    title: 'Position',
    company: 'Company',
    startDate: 'Start Date',
    endDate: 'End Date',
    bullets: 'Bullet Points',
    addBullet: 'Add Bullet',
    removeBullet: 'Remove',
    degree: 'Degree',
    institution: 'Institution',
    skillName: 'Skill',
    projectName: 'Project Name',
    description: 'Description',
    technologies: 'Technologies',
    certName: 'Certificate Name',
    issuer: 'Issuing Organization',
    date: 'Date',
    add: 'Add',
    remove: 'Delete',
    hide: 'Hide',
    show: 'Show',
    present: 'Present',
    save: 'Save',
    cancel: 'Cancel',
    editSection: 'Edit Section',
    noItems: 'No items yet',
  },
};

// Editable Text Field
interface EditableFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  multiline?: boolean;
  placeholder?: string;
}

function EditableField({ label, value, onChange, multiline, placeholder }: EditableFieldProps) {
  return (
    <div className="mb-3">
      <label className="block text-xs text-slate-400 mb-1">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 resize-none"
          rows={3}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
        />
      )}
    </div>
  );
}

// Section Header
interface SectionHeaderProps {
  title: string;
  isExpanded: boolean;
  onToggle: () => void;
  onAdd?: () => void;
  showAdd?: boolean;
}

function SectionHeader({ title, isExpanded, onToggle, onAdd, showAdd }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between py-2 px-3 bg-slate-700/50 rounded-lg mb-2">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 text-white font-medium text-sm hover:text-blue-400 transition-colors"
      >
        <svg
          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        {title}
      </button>
      {showAdd && (
        <button
          onClick={onAdd}
          className="p-1 text-slate-400 hover:text-green-400 transition-colors"
          title="Add"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      )}
    </div>
  );
}

// Item Actions
interface ItemActionsProps {
  isHidden: boolean;
  onToggle: () => void;
  onRemove: () => void;
  labels: typeof LABELS['tr'];
}

function ItemActions({ isHidden, onToggle, onRemove, labels }: ItemActionsProps) {
  return (
    <div className="flex gap-2 mt-2 pt-2 border-t border-slate-600">
      <button
        onClick={onToggle}
        className={`flex-1 px-2 py-1 text-xs rounded transition-colors ${
          isHidden
            ? 'bg-yellow-600/20 text-yellow-400 hover:bg-yellow-600/30'
            : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
        }`}
      >
        {isHidden ? labels.show : labels.hide}
      </button>
      <button
        onClick={onRemove}
        className="flex-1 px-2 py-1 text-xs bg-red-600/20 text-red-400 hover:bg-red-600/30 rounded transition-colors"
      >
        {labels.remove}
      </button>
    </div>
  );
}

export function ContentEditor({ language }: ContentEditorProps) {
  const labels = LABELS[language];
  const {
    editableCV,
    updateContact,
    updateSummary,
    updateItem,
    addItem,
    removeItem,
    toggleItem,
  } = useEditor();
  const mergedCV = useMergedCV();

  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['contact', 'summary']));

  const toggleSection = useCallback((section: string) => {
    setExpandedSections((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(section)) {
        newSet.delete(section);
      } else {
        newSet.add(section);
      }
      return newSet;
    });
  }, []);

  // Get current value with customization fallback
  const getContactValue = (field: keyof typeof editableCV.customizations.contact) => {
    return (editableCV.customizations.contact[field] ?? editableCV.baseCV.contact[field]) || '';
  };

  const getSummaryValue = () => {
    return editableCV.customizations.summary ?? editableCV.baseCV.summary;
  };

  // Handle bullet point changes for experience
  const handleBulletChange = (expId: string, bulletIndex: number, value: string) => {
    const exp = mergedCV.allExperience.find((e) => e.id === expId);
    if (!exp) return;
    const newBullets = [...exp.bullets];
    newBullets[bulletIndex] = value;
    updateItem('experience', expId, 'bullets', newBullets);
  };

  const handleAddBullet = (expId: string) => {
    const exp = mergedCV.allExperience.find((e) => e.id === expId);
    if (!exp) return;
    const newBullets = [...exp.bullets, ''];
    updateItem('experience', expId, 'bullets', newBullets);
  };

  const handleRemoveBullet = (expId: string, bulletIndex: number) => {
    const exp = mergedCV.allExperience.find((e) => e.id === expId);
    if (!exp) return;
    const newBullets = exp.bullets.filter((_, i) => i !== bulletIndex);
    updateItem('experience', expId, 'bullets', newBullets);
  };

  return (
    <div className="h-full overflow-y-auto p-4 space-y-4">
      {/* Contact Section */}
      <div>
        <SectionHeader
          title={labels.contact}
          isExpanded={expandedSections.has('contact')}
          onToggle={() => toggleSection('contact')}
        />
        {expandedSections.has('contact') && (
          <div className="pl-2 space-y-1">
            <EditableField
              label={labels.fullName}
              value={getContactValue('fullName')}
              onChange={(v) => updateContact('fullName', v)}
            />
            <EditableField
              label={labels.email}
              value={getContactValue('email')}
              onChange={(v) => updateContact('email', v)}
            />
            <EditableField
              label={labels.phone}
              value={getContactValue('phone')}
              onChange={(v) => updateContact('phone', v)}
            />
            <EditableField
              label={labels.location}
              value={getContactValue('location')}
              onChange={(v) => updateContact('location', v)}
            />
            <EditableField
              label={labels.linkedin}
              value={getContactValue('linkedin')}
              onChange={(v) => updateContact('linkedin', v)}
            />
            <EditableField
              label={labels.github}
              value={getContactValue('github')}
              onChange={(v) => updateContact('github', v)}
            />
            <EditableField
              label={labels.website}
              value={getContactValue('website')}
              onChange={(v) => updateContact('website', v)}
            />
          </div>
        )}
      </div>

      {/* Summary Section */}
      <div>
        <SectionHeader
          title={labels.summary}
          isExpanded={expandedSections.has('summary')}
          onToggle={() => toggleSection('summary')}
        />
        {expandedSections.has('summary') && (
          <div className="pl-2">
            <EditableField
              label=""
              value={getSummaryValue()}
              onChange={(v) => updateSummary(v)}
              multiline
            />
          </div>
        )}
      </div>

      {/* Experience Section */}
      <div>
        <SectionHeader
          title={labels.experience}
          isExpanded={expandedSections.has('experience')}
          onToggle={() => toggleSection('experience')}
          showAdd
          onAdd={() => addItem('experience')}
        />
        {expandedSections.has('experience') && (
          <div className="pl-2 space-y-3">
            {mergedCV.allExperience.length === 0 ? (
              <p className="text-slate-500 text-sm">{labels.noItems}</p>
            ) : (
              mergedCV.allExperience.map((exp) => (
                <div
                  key={exp.id}
                  className={`p-3 bg-slate-700/30 rounded-lg border ${
                    exp.isHidden ? 'border-yellow-600/50 opacity-60' : 'border-slate-600'
                  }`}
                >
                  <EditableField
                    label={labels.title}
                    value={exp.title}
                    onChange={(v) => updateItem('experience', exp.id, 'title', v)}
                  />
                  <EditableField
                    label={labels.company}
                    value={exp.company}
                    onChange={(v) => updateItem('experience', exp.id, 'company', v)}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <EditableField
                      label={labels.startDate}
                      value={exp.startDate}
                      onChange={(v) => updateItem('experience', exp.id, 'startDate', v)}
                    />
                    <EditableField
                      label={labels.endDate}
                      value={exp.endDate || ''}
                      onChange={(v) => updateItem('experience', exp.id, 'endDate', v)}
                      placeholder={labels.present}
                    />
                  </div>

                  {/* Bullet Points */}
                  <div className="mt-2">
                    <label className="block text-xs text-slate-400 mb-1">{labels.bullets}</label>
                    {exp.bullets.map((bullet, idx) => (
                      <div key={idx} className="flex gap-2 mb-2">
                        <input
                          type="text"
                          value={bullet}
                          onChange={(e) => handleBulletChange(exp.id, idx, e.target.value)}
                          className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                        />
                        <button
                          onClick={() => handleRemoveBullet(exp.id, idx)}
                          className="p-2 text-red-400 hover:bg-red-600/20 rounded transition-colors"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => handleAddBullet(exp.id)}
                      className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
                    >
                      + {labels.addBullet}
                    </button>
                  </div>

                  <ItemActions
                    isHidden={exp.isHidden}
                    onToggle={() => toggleItem('experience', exp.id)}
                    onRemove={() => removeItem('experience', exp.id)}
                    labels={labels}
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Education Section */}
      <div>
        <SectionHeader
          title={labels.education}
          isExpanded={expandedSections.has('education')}
          onToggle={() => toggleSection('education')}
          showAdd
          onAdd={() => addItem('education')}
        />
        {expandedSections.has('education') && (
          <div className="pl-2 space-y-3">
            {mergedCV.allEducation.length === 0 ? (
              <p className="text-slate-500 text-sm">{labels.noItems}</p>
            ) : (
              mergedCV.allEducation.map((edu) => (
                <div
                  key={edu.id}
                  className={`p-3 bg-slate-700/30 rounded-lg border ${
                    edu.isHidden ? 'border-yellow-600/50 opacity-60' : 'border-slate-600'
                  }`}
                >
                  <EditableField
                    label={labels.degree}
                    value={edu.degree}
                    onChange={(v) => updateItem('education', edu.id, 'degree', v)}
                  />
                  <EditableField
                    label={labels.institution}
                    value={edu.institution}
                    onChange={(v) => updateItem('education', edu.id, 'institution', v)}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <EditableField
                      label={labels.startDate}
                      value={edu.startDate || ''}
                      onChange={(v) => updateItem('education', edu.id, 'startDate', v)}
                    />
                    <EditableField
                      label={labels.endDate}
                      value={edu.endDate || ''}
                      onChange={(v) => updateItem('education', edu.id, 'endDate', v)}
                    />
                  </div>
                  <ItemActions
                    isHidden={edu.isHidden}
                    onToggle={() => toggleItem('education', edu.id)}
                    onRemove={() => removeItem('education', edu.id)}
                    labels={labels}
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Skills Section */}
      <div>
        <SectionHeader
          title={labels.skills}
          isExpanded={expandedSections.has('skills')}
          onToggle={() => toggleSection('skills')}
          showAdd
          onAdd={() => addItem('skills')}
        />
        {expandedSections.has('skills') && (
          <div className="pl-2 space-y-2">
            {mergedCV.allSkills.length === 0 ? (
              <p className="text-slate-500 text-sm">{labels.noItems}</p>
            ) : (
              mergedCV.allSkills.map((skill) => (
                <div
                  key={skill.id}
                  className={`p-3 bg-slate-700/30 rounded-lg border flex items-center gap-3 ${
                    skill.isHidden ? 'border-yellow-600/50 opacity-60' : 'border-slate-600'
                  }`}
                >
                  <input
                    type="text"
                    value={skill.name}
                    onChange={(e) => updateItem('skills', skill.id, 'name', e.target.value)}
                    className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500"
                  />
                  <button
                    onClick={() => toggleItem('skills', skill.id)}
                    className={`p-2 rounded transition-colors ${
                      skill.isHidden ? 'text-yellow-400' : 'text-slate-400 hover:text-slate-300'
                    }`}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {skill.isHidden ? (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      ) : (
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      )}
                    </svg>
                  </button>
                  <button
                    onClick={() => removeItem('skills', skill.id)}
                    className="p-2 text-red-400 hover:bg-red-600/20 rounded transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Certifications Section */}
      <div>
        <SectionHeader
          title={labels.certifications}
          isExpanded={expandedSections.has('certifications')}
          onToggle={() => toggleSection('certifications')}
          showAdd
          onAdd={() => addItem('certifications')}
        />
        {expandedSections.has('certifications') && (
          <div className="pl-2 space-y-3">
            {mergedCV.allCertifications.length === 0 ? (
              <p className="text-slate-500 text-sm">{labels.noItems}</p>
            ) : (
              mergedCV.allCertifications.map((cert) => (
                <div
                  key={cert.id}
                  className={`p-3 bg-slate-700/30 rounded-lg border ${
                    cert.isHidden ? 'border-yellow-600/50 opacity-60' : 'border-slate-600'
                  }`}
                >
                  <EditableField
                    label={labels.certName}
                    value={cert.name}
                    onChange={(v) => updateItem('certifications', cert.id, 'name', v)}
                  />
                  <EditableField
                    label={labels.issuer}
                    value={cert.issuer}
                    onChange={(v) => updateItem('certifications', cert.id, 'issuer', v)}
                  />
                  <EditableField
                    label={labels.date}
                    value={cert.date || ''}
                    onChange={(v) => updateItem('certifications', cert.id, 'date', v)}
                  />
                  <ItemActions
                    isHidden={cert.isHidden}
                    onToggle={() => toggleItem('certifications', cert.id)}
                    onRemove={() => removeItem('certifications', cert.id)}
                    labels={labels}
                  />
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default ContentEditor;
