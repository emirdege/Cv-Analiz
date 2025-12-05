'use client';

import React from 'react';
import { SkillLevel } from '@/types/cv-optimizer';

interface TemplateProps {
  contact: {
    fullName: string;
    email: string | null;
    phone: string | null;
    location: string | null;
    linkedin: string | null;
    github: string | null;
    website: string | null;
  };
  summary: string;
  experience: Array<{
    id: string;
    title: string;
    company: string;
    location: string | null;
    startDate: string;
    endDate: string | null;
    isCurrentRole: boolean;
    bullets: string[];
  }>;
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    location: string | null;
    startDate: string | null;
    endDate: string | null;
    gpa: string | null;
    achievements: string[];
  }>;
  skills: Array<{
    id: string;
    name: string;
    level: SkillLevel;
    levelScore: number;
  }>;
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string | null;
  }>;
  photo: string | null;
  language: 'tr' | 'en';
  sectionOrder: string[];
}

const SKILL_COLORS: Record<SkillLevel, string> = {
  Beginner: '#f97316',
  Intermediate: '#eab308',
  Advanced: '#3b82f6',
  Expert: '#22c55e',
};

const LABELS = {
  tr: {
    summary: 'Profesyonel Özet',
    experience: 'İş Deneyimi',
    education: 'Eğitim',
    skills: 'Beceriler',
    certifications: 'Sertifikalar',
    present: 'Devam Ediyor',
    contact: 'İletişim',
  },
  en: {
    summary: 'Professional Summary',
    experience: 'Work Experience',
    education: 'Education',
    skills: 'Skills',
    certifications: 'Certifications',
    present: 'Present',
    contact: 'Contact',
  },
};

export function ProfessionalTemplate({
  contact,
  summary,
  experience,
  education,
  skills,
  certifications,
  photo,
  language,
  sectionOrder,
}: TemplateProps) {
  const labels = LABELS[language];

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'summary':
        return summary ? (
          <div key="summary" className="mb-6">
            <h2 className="text-lg font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">
              {labels.summary}
            </h2>
            <p className="text-gray-700 text-sm leading-relaxed">{summary}</p>
          </div>
        ) : null;

      case 'experience':
        return experience.length > 0 ? (
          <div key="experience" className="mb-6">
            <h2 className="text-lg font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">
              {labels.experience}
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                      <p className="text-blue-600 text-sm">{exp.company}</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <p>
                        {exp.startDate} - {exp.endDate || labels.present}
                      </p>
                      {exp.location && <p>{exp.location}</p>}
                    </div>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="text-sm text-gray-700 flex">
                          <span className="text-blue-500 mr-2">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'education':
        return education.length > 0 ? (
          <div key="education" className="mb-6">
            <h2 className="text-lg font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">
              {labels.education}
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-900">{edu.degree}</h3>
                      <p className="text-blue-600 text-sm">{edu.institution}</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      {(edu.startDate || edu.endDate) && (
                        <p>
                          {edu.startDate || ''} - {edu.endDate || ''}
                        </p>
                      )}
                      {edu.gpa && <p>GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'skills':
        return skills.length > 0 ? (
          <div key="skills" className="mb-6">
            <h2 className="text-lg font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">
              {labels.skills}
            </h2>
            <div className="grid grid-cols-2 gap-2">
              {skills.map((skill) => (
                <div key={skill.id} className="flex items-center gap-2">
                  <span className="text-sm text-gray-700 flex-1">{skill.name}</span>
                  <div className="w-20 h-2 bg-gray-200 rounded-full">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skill.levelScore}%`,
                        backgroundColor: SKILL_COLORS[skill.level],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'certifications':
        return certifications.length > 0 ? (
          <div key="certifications" className="mb-6">
            <h2 className="text-lg font-bold text-blue-800 border-b-2 border-blue-200 pb-1 mb-3">
              {labels.certifications}
            </h2>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between">
                  <div>
                    <span className="font-medium text-sm text-gray-900">{cert.name}</span>
                    <span className="text-sm text-gray-500"> - {cert.issuer}</span>
                  </div>
                  {cert.date && <span className="text-sm text-gray-500">{cert.date}</span>}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="bg-white p-8 max-w-[210mm] mx-auto shadow-lg" style={{ minHeight: '297mm' }}>
      {/* Header */}
      <header className="mb-6 pb-4 border-b-2 border-blue-600">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{contact.fullName}</h1>
            <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600">
              {contact.email && <span>{contact.email}</span>}
              {contact.phone && <span>{contact.phone}</span>}
              {contact.location && <span>{contact.location}</span>}
            </div>
            <div className="flex flex-wrap gap-3 mt-1 text-sm text-blue-600">
              {contact.linkedin && <span>LinkedIn</span>}
              {contact.github && <span>GitHub</span>}
              {contact.website && <span>Website</span>}
            </div>
          </div>
          {photo && (
            <img
              src={photo}
              alt={contact.fullName}
              className="w-24 h-24 rounded-full object-cover border-2 border-blue-200"
            />
          )}
        </div>
      </header>

      {/* Content - Render sections in order */}
      <main>
        {sectionOrder
          .filter((s) => s !== 'contact' && s !== 'photo')
          .map((section) => renderSection(section))}
      </main>
    </div>
  );
}

// PDF-optimized HTML generation
export function generateProfessionalHTML(props: TemplateProps): string {
  const labels = LABELS[props.language];

  const contactItems = [
    props.contact.email,
    props.contact.phone,
    props.contact.location,
  ].filter(Boolean);

  const links = [
    props.contact.linkedin ? 'LinkedIn' : null,
    props.contact.github ? 'GitHub' : null,
    props.contact.website ? 'Portfolio' : null,
  ].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="${props.language}">
<head>
  <meta charset="UTF-8">
  <style>
    @page {
      size: A4;
      margin: 15mm;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1f2937;
      background: #ffffff;
    }

    .container {
      max-width: 100%;
    }

    /* Header */
    .header {
      border-bottom: 3px solid #1e40af;
      padding-bottom: 15px;
      margin-bottom: 20px;
    }

    .header-content {
      width: 100%;
    }

    .header-left {
      display: inline-block;
      vertical-align: top;
      width: ${props.photo ? '75%' : '100%'};
    }

    .header-right {
      display: inline-block;
      vertical-align: top;
      width: 20%;
      text-align: right;
    }

    .name {
      font-size: 26pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 8px;
      letter-spacing: -0.5px;
    }

    .contact-row {
      font-size: 10pt;
      color: #4b5563;
      margin-bottom: 4px;
    }

    .contact-row span {
      margin-right: 15px;
    }

    .links-row {
      font-size: 10pt;
      color: #1e40af;
    }

    .links-row span {
      margin-right: 12px;
      padding: 2px 8px;
      background: #dbeafe;
      border-radius: 3px;
    }

    .photo {
      width: 85px;
      height: 85px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #dbeafe;
    }

    /* Section */
    .section {
      margin-bottom: 18px;
    }

    .section-title {
      font-size: 12pt;
      font-weight: 700;
      color: #1e40af;
      text-transform: uppercase;
      letter-spacing: 1px;
      padding-bottom: 6px;
      border-bottom: 2px solid #dbeafe;
      margin-bottom: 12px;
    }

    /* Summary */
    .summary-text {
      font-size: 10pt;
      color: #374151;
      line-height: 1.6;
      text-align: justify;
    }

    /* Experience */
    .exp-item {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }

    .exp-header {
      margin-bottom: 6px;
    }

    .exp-title {
      font-size: 11pt;
      font-weight: 600;
      color: #111827;
      display: inline;
    }

    .exp-company {
      font-size: 10pt;
      color: #1e40af;
      font-weight: 500;
    }

    .exp-meta {
      font-size: 9pt;
      color: #6b7280;
      float: right;
      text-align: right;
    }

    .exp-bullets {
      margin-top: 6px;
      padding-left: 0;
      list-style: none;
    }

    .exp-bullets li {
      font-size: 10pt;
      color: #374151;
      margin-bottom: 4px;
      padding-left: 15px;
      position: relative;
    }

    .exp-bullets li:before {
      content: "▸";
      position: absolute;
      left: 0;
      color: #3b82f6;
      font-size: 10pt;
    }

    /* Education */
    .edu-item {
      margin-bottom: 10px;
      page-break-inside: avoid;
    }

    .edu-degree {
      font-size: 11pt;
      font-weight: 600;
      color: #111827;
    }

    .edu-school {
      font-size: 10pt;
      color: #1e40af;
    }

    .edu-meta {
      font-size: 9pt;
      color: #6b7280;
      float: right;
    }

    /* Skills */
    .skills-grid {
      width: 100%;
    }

    .skill-row {
      display: inline-block;
      width: 48%;
      margin-bottom: 8px;
      margin-right: 2%;
      vertical-align: top;
    }

    .skill-name {
      font-size: 10pt;
      color: #374151;
      display: inline-block;
      width: 55%;
    }

    .skill-bar-bg {
      display: inline-block;
      width: 40%;
      height: 8px;
      background: #e5e7eb;
      border-radius: 4px;
      vertical-align: middle;
    }

    .skill-bar {
      height: 100%;
      border-radius: 4px;
    }

    /* Certifications */
    .cert-item {
      margin-bottom: 6px;
      font-size: 10pt;
    }

    .cert-name {
      font-weight: 600;
      color: #111827;
    }

    .cert-issuer {
      color: #6b7280;
    }

    .cert-date {
      float: right;
      color: #9ca3af;
      font-size: 9pt;
    }

    .clearfix:after {
      content: "";
      display: table;
      clear: both;
    }
  </style>
</head>
<body>
  <div class="container">
    <!-- Header -->
    <div class="header clearfix">
      <div class="header-left">
        <div class="name">${props.contact.fullName}</div>
        <div class="contact-row">
          ${contactItems.map(item => `<span>${item}</span>`).join('')}
        </div>
        ${links.length > 0 ? `
        <div class="links-row">
          ${links.map(link => `<span>${link}</span>`).join('')}
        </div>
        ` : ''}
      </div>
      ${props.photo ? `
      <div class="header-right">
        <img src="${props.photo}" class="photo" alt="">
      </div>
      ` : ''}
    </div>

    <!-- Summary -->
    ${props.summary ? `
    <div class="section">
      <div class="section-title">${labels.summary}</div>
      <p class="summary-text">${props.summary}</p>
    </div>
    ` : ''}

    <!-- Experience -->
    ${props.experience.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.experience}</div>
      ${props.experience.map(exp => `
      <div class="exp-item clearfix">
        <div class="exp-header clearfix">
          <span class="exp-title">${exp.title}</span>
          <span class="exp-meta">${exp.startDate} - ${exp.endDate || labels.present}${exp.location ? `<br>${exp.location}` : ''}</span>
          <div class="exp-company">${exp.company}</div>
        </div>
        ${exp.bullets.length > 0 ? `
        <ul class="exp-bullets">
          ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
        </ul>
        ` : ''}
      </div>
      `).join('')}
    </div>
    ` : ''}

    <!-- Skills -->
    ${props.skills.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.skills}</div>
      <div class="skills-grid">
        ${props.skills.map(skill => `
        <div class="skill-row">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-bar-bg">
            <span class="skill-bar" style="width: ${skill.levelScore}%; background: ${SKILL_COLORS[skill.level]};"></span>
          </span>
        </div>
        `).join('')}
      </div>
    </div>
    ` : ''}

    <!-- Education -->
    ${props.education.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.education}</div>
      ${props.education.map(edu => `
      <div class="edu-item clearfix">
        <span class="edu-meta">${edu.startDate || ''} - ${edu.endDate || ''}</span>
        <div class="edu-degree">${edu.degree}</div>
        <div class="edu-school">${edu.institution}</div>
      </div>
      `).join('')}
    </div>
    ` : ''}

    <!-- Certifications -->
    ${props.certifications.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.certifications}</div>
      ${props.certifications.map(cert => `
      <div class="cert-item clearfix">
        ${cert.date ? `<span class="cert-date">${cert.date}</span>` : ''}
        <span class="cert-name">${cert.name}</span>
        <span class="cert-issuer"> — ${cert.issuer}</span>
      </div>
      `).join('')}
    </div>
    ` : ''}
  </div>
</body>
</html>`;
}
