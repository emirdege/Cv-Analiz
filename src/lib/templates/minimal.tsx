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
    startDate: string | null;
    endDate: string | null;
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

const LABELS = {
  tr: {
    summary: 'Profil',
    experience: 'Deneyim',
    education: 'Eğitim',
    skills: 'Beceriler',
    certifications: 'Sertifikalar',
    present: 'Günümüz',
  },
  en: {
    summary: 'Profile',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    certifications: 'Certifications',
    present: 'Present',
  },
};

export function MinimalTemplate({
  contact,
  summary,
  experience,
  education,
  skills,
  certifications,
  language,
}: TemplateProps) {
  const labels = LABELS[language];

  return (
    <div className="bg-white p-10 max-w-[210mm] mx-auto" style={{ minHeight: '297mm' }}>
      {/* Header - Simple and Clean */}
      <header className="text-center mb-8 pb-6 border-b border-gray-300">
        <h1 className="text-2xl font-light text-gray-900 tracking-wide uppercase">
          {contact.fullName}
        </h1>
        <div className="flex justify-center flex-wrap gap-4 mt-3 text-sm text-gray-600">
          {contact.email && <span>{contact.email}</span>}
          {contact.phone && <span>•</span>}
          {contact.phone && <span>{contact.phone}</span>}
          {contact.location && <span>•</span>}
          {contact.location && <span>{contact.location}</span>}
        </div>
        <div className="flex justify-center gap-4 mt-2 text-sm text-gray-500">
          {contact.linkedin && <span>LinkedIn</span>}
          {contact.github && <span>GitHub</span>}
          {contact.website && <span>Website</span>}
        </div>
      </header>

      {/* Summary */}
      {summary && (
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">
            {labels.summary}
          </h2>
          <p className="text-gray-700 text-sm leading-relaxed">{summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
            {labels.experience}
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <span className="font-medium text-gray-900">{exp.title}</span>
                    <span className="text-gray-500"> — {exp.company}</span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {exp.startDate} – {exp.endDate || labels.present}
                  </span>
                </div>
                {exp.bullets.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-gray-600">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>– {bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
            {labels.education}
          </h2>
          <div className="space-y-2">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-baseline">
                <div>
                  <span className="font-medium text-gray-900">{edu.degree}</span>
                  <span className="text-gray-500"> — {edu.institution}</span>
                </div>
                <span className="text-xs text-gray-400">
                  {edu.startDate} – {edu.endDate}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills - Simple Tags */}
      {skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
            {labels.skills}
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="text-sm text-gray-700 border border-gray-300 px-3 py-1 rounded-full"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
            {labels.certifications}
          </h2>
          <div className="space-y-1">
            {certifications.map((cert) => (
              <div key={cert.id} className="text-sm">
                <span className="text-gray-900">{cert.name}</span>
                <span className="text-gray-500"> — {cert.issuer}</span>
                {cert.date && <span className="text-gray-400 text-xs ml-2">({cert.date})</span>}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// PDF-optimized HTML - clean ATS-friendly design
export function generateMinimalHTML(props: TemplateProps): string {
  const labels = LABELS[props.language];

  const contactParts = [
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
      margin: 20mm 25mm;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Georgia', 'Times New Roman', serif;
      font-size: 10pt;
      line-height: 1.6;
      color: #111827;
      background: #ffffff;
    }

    .container {
      max-width: 100%;
    }

    /* Header */
    .header {
      text-align: center;
      border-bottom: 1px solid #d1d5db;
      padding-bottom: 20px;
      margin-bottom: 25px;
    }

    .name {
      font-size: 22pt;
      font-weight: 300;
      letter-spacing: 4px;
      text-transform: uppercase;
      color: #111827;
      margin-bottom: 12px;
    }

    .contact-line {
      font-size: 10pt;
      color: #4b5563;
      margin-bottom: 6px;
    }

    .contact-line span {
      margin: 0 8px;
    }

    .links-line {
      font-size: 9pt;
      color: #6b7280;
    }

    .links-line span {
      margin: 0 6px;
    }

    /* Section */
    .section {
      margin-bottom: 22px;
    }

    .section-title {
      font-size: 9pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: #6b7280;
      margin-bottom: 12px;
      padding-bottom: 4px;
      border-bottom: 1px solid #e5e7eb;
    }

    /* Summary */
    .summary-text {
      font-size: 10pt;
      color: #374151;
      line-height: 1.7;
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
      font-weight: 600;
      color: #111827;
      font-size: 11pt;
    }

    .exp-company {
      color: #6b7280;
    }

    .exp-date {
      float: right;
      font-size: 9pt;
      color: #9ca3af;
    }

    .exp-bullets {
      padding-left: 0;
      list-style: none;
      margin-top: 6px;
    }

    .exp-bullets li {
      font-size: 10pt;
      color: #374151;
      margin-bottom: 4px;
      padding-left: 12px;
      position: relative;
    }

    .exp-bullets li:before {
      content: "–";
      position: absolute;
      left: 0;
      color: #9ca3af;
    }

    /* Education */
    .edu-item {
      margin-bottom: 8px;
      page-break-inside: avoid;
    }

    .edu-degree {
      font-weight: 600;
      color: #111827;
    }

    .edu-school {
      color: #6b7280;
    }

    .edu-date {
      float: right;
      font-size: 9pt;
      color: #9ca3af;
    }

    /* Skills */
    .skills-list {
      font-size: 10pt;
      color: #374151;
      line-height: 1.8;
    }

    .skill-tag {
      display: inline-block;
      padding: 3px 12px;
      margin: 3px 4px 3px 0;
      border: 1px solid #d1d5db;
      border-radius: 20px;
      font-size: 9pt;
      color: #374151;
    }

    /* Certifications */
    .cert-item {
      margin-bottom: 6px;
      font-size: 10pt;
    }

    .cert-name {
      font-weight: 500;
      color: #111827;
    }

    .cert-issuer {
      color: #6b7280;
    }

    .cert-date {
      color: #9ca3af;
      font-size: 9pt;
      margin-left: 8px;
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
    <div class="header">
      <div class="name">${props.contact.fullName}</div>
      <div class="contact-line">
        ${contactParts.map((item, i) => `${i > 0 ? '<span>•</span>' : ''}${item}`).join('')}
      </div>
      ${links.length > 0 ? `
      <div class="links-line">
        ${links.join(' • ')}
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
        <span class="exp-date">${exp.startDate} – ${exp.endDate || labels.present}</span>
        <div class="exp-header">
          <span class="exp-title">${exp.title}</span>
          <span class="exp-company"> — ${exp.company}</span>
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

    <!-- Education -->
    ${props.education.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.education}</div>
      ${props.education.map(edu => `
      <div class="edu-item clearfix">
        <span class="edu-date">${edu.startDate || ''} – ${edu.endDate || ''}</span>
        <span class="edu-degree">${edu.degree}</span>
        <span class="edu-school"> — ${edu.institution}</span>
      </div>
      `).join('')}
    </div>
    ` : ''}

    <!-- Skills -->
    ${props.skills.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.skills}</div>
      <div class="skills-list">
        ${props.skills.map(s => `<span class="skill-tag">${s.name}</span>`).join('')}
      </div>
    </div>
    ` : ''}

    <!-- Certifications -->
    ${props.certifications.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.certifications}</div>
      ${props.certifications.map(c => `
      <div class="cert-item">
        <span class="cert-name">${c.name}</span>
        <span class="cert-issuer"> — ${c.issuer}</span>
        ${c.date ? `<span class="cert-date">(${c.date})</span>` : ''}
      </div>
      `).join('')}
    </div>
    ` : ''}
  </div>
</body>
</html>`;
}
