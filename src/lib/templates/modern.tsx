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
  }>;
  skills: Array<{
    id: string;
    name: string;
    level: SkillLevel;
    levelScore: number;
  }>;
  projects: Array<{
    id: string;
    name: string;
    description: string;
    technologies: string[];
  }>;
  photo: string | null;
  language: 'tr' | 'en';
  sectionOrder: string[];
}

const SKILL_COLORS: Record<SkillLevel, string> = {
  Beginner: '#fbbf24',
  Intermediate: '#34d399',
  Advanced: '#10b981',
  Expert: '#059669',
};

const LABELS = {
  tr: {
    contact: 'İletişim',
    summary: 'Hakkımda',
    experience: 'Deneyim',
    education: 'Eğitim',
    skills: 'Beceriler',
    projects: 'Projeler',
    present: 'Devam Ediyor',
  },
  en: {
    contact: 'Contact',
    summary: 'About Me',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    present: 'Present',
  },
};

export function ModernTemplate({
  contact,
  summary,
  experience,
  education,
  skills,
  projects,
  photo,
  language,
}: TemplateProps) {
  const labels = LABELS[language];

  return (
    <div className="bg-white max-w-[210mm] mx-auto shadow-lg flex" style={{ minHeight: '297mm' }}>
      {/* Sidebar */}
      <aside className="w-1/3 bg-emerald-700 text-white p-6">
        {/* Photo */}
        {photo && (
          <div className="mb-6 flex justify-center">
            <img
              src={photo}
              alt={contact.fullName}
              className="w-28 h-28 rounded-full object-cover border-4 border-white/30 shadow-lg"
            />
          </div>
        )}

        {/* Contact */}
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-3 text-emerald-200 border-b border-emerald-500 pb-2">
            {labels.contact}
          </h2>
          <div className="space-y-2 text-sm">
            {contact.email && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-300">@</span>
                <span className="break-all">{contact.email}</span>
              </div>
            )}
            {contact.phone && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-300">#</span>
                <span>{contact.phone}</span>
              </div>
            )}
            {contact.location && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-300">*</span>
                <span>{contact.location}</span>
              </div>
            )}
            {contact.linkedin && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-300">in</span>
                <span>LinkedIn</span>
              </div>
            )}
            {contact.github && (
              <div className="flex items-start gap-2">
                <span className="text-emerald-300">&lt;&gt;</span>
                <span>GitHub</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 text-emerald-200 border-b border-emerald-500 pb-2">
              {labels.skills}
            </h2>
            <div className="space-y-3">
              {skills.map((skill) => (
                <div key={skill.id}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{skill.name}</span>
                    <span className="text-emerald-300 text-xs">{skill.levelScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-emerald-900 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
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
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 text-emerald-200 border-b border-emerald-500 pb-2">
              {labels.education}
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <p className="font-semibold">{edu.degree}</p>
                  <p className="text-emerald-200">{edu.institution}</p>
                  <p className="text-emerald-300 text-xs mt-1">
                    {edu.startDate} - {edu.endDate}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="mb-6 pb-4 border-b-2 border-emerald-200">
          <h1 className="text-3xl font-bold text-gray-900">{contact.fullName}</h1>
          {summary && (
            <div className="mt-4">
              <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-2">
                {labels.summary}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
            </div>
          )}
        </header>

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4 pb-2 border-b border-emerald-100">
              {labels.experience}
            </h2>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{exp.title}</h3>
                      <p className="text-emerald-600 text-sm font-medium">{exp.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded whitespace-nowrap">
                      {exp.startDate} - {exp.endDate || labels.present}
                    </span>
                  </div>
                  {exp.bullets.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="text-sm text-gray-600 flex">
                          <span className="text-emerald-500 mr-2 font-bold">›</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {projects && projects.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-wider text-emerald-600 mb-4 pb-2 border-b border-emerald-100">
              {labels.projects}
            </h2>
            <div className="space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <h3 className="font-bold text-gray-900">{proj.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{proj.description}</p>
                  {proj.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {proj.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// PDF-optimized HTML with table-based layout for reliable rendering
export function generateModernHTML(props: TemplateProps): string {
  const labels = LABELS[props.language];

  return `<!DOCTYPE html>
<html lang="${props.language}">
<head>
  <meta charset="UTF-8">
  <style>
    @page {
      size: A4;
      margin: 0;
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

    .layout-table {
      width: 100%;
      min-height: 297mm;
      border-collapse: collapse;
    }

    /* Sidebar */
    .sidebar {
      width: 35%;
      background: linear-gradient(180deg, #047857 0%, #065f46 100%);
      color: #ffffff;
      padding: 25px 20px;
      vertical-align: top;
    }

    .photo-container {
      text-align: center;
      margin-bottom: 20px;
    }

    .photo {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 4px solid rgba(255,255,255,0.3);
      object-fit: cover;
    }

    .sidebar-section {
      margin-bottom: 20px;
    }

    .sidebar-title {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #a7f3d0;
      border-bottom: 1px solid #10b981;
      padding-bottom: 6px;
      margin-bottom: 12px;
    }

    .contact-item {
      font-size: 9pt;
      margin-bottom: 8px;
      word-break: break-word;
    }

    .contact-icon {
      color: #6ee7b7;
      font-weight: bold;
      margin-right: 8px;
      display: inline-block;
      width: 16px;
    }

    .skill-item {
      margin-bottom: 10px;
    }

    .skill-name {
      font-size: 9pt;
      margin-bottom: 4px;
    }

    .skill-bar-bg {
      width: 100%;
      height: 6px;
      background: #064e3b;
      border-radius: 3px;
    }

    .skill-bar {
      height: 100%;
      border-radius: 3px;
    }

    .edu-item {
      margin-bottom: 12px;
      font-size: 9pt;
    }

    .edu-degree {
      font-weight: 600;
    }

    .edu-school {
      color: #a7f3d0;
    }

    .edu-date {
      color: #6ee7b7;
      font-size: 8pt;
      margin-top: 2px;
    }

    /* Main Content */
    .main-content {
      width: 65%;
      padding: 25px 30px;
      vertical-align: top;
    }

    .header {
      border-bottom: 3px solid #10b981;
      padding-bottom: 15px;
      margin-bottom: 20px;
    }

    .name {
      font-size: 24pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 10px;
    }

    .summary-title {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #059669;
      margin-bottom: 8px;
    }

    .summary-text {
      font-size: 10pt;
      color: #4b5563;
      line-height: 1.6;
    }

    .section {
      margin-bottom: 18px;
    }

    .section-title {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #059669;
      border-bottom: 2px solid #d1fae5;
      padding-bottom: 6px;
      margin-bottom: 12px;
    }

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
    }

    .exp-company {
      font-size: 10pt;
      color: #059669;
      font-weight: 500;
    }

    .exp-date {
      font-size: 9pt;
      color: #6b7280;
      background: #f3f4f6;
      padding: 2px 8px;
      border-radius: 3px;
      float: right;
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
      padding-left: 14px;
      position: relative;
    }

    .exp-bullets li:before {
      content: "›";
      position: absolute;
      left: 0;
      color: #10b981;
      font-weight: bold;
      font-size: 12pt;
    }

    .project-item {
      margin-bottom: 12px;
      page-break-inside: avoid;
    }

    .project-name {
      font-size: 11pt;
      font-weight: 600;
      color: #111827;
    }

    .project-desc {
      font-size: 10pt;
      color: #4b5563;
      margin-top: 4px;
    }

    .tech-tags {
      margin-top: 6px;
    }

    .tech-tag {
      display: inline-block;
      font-size: 8pt;
      background: #ecfdf5;
      color: #047857;
      padding: 2px 8px;
      border-radius: 3px;
      border: 1px solid #a7f3d0;
      margin-right: 4px;
      margin-bottom: 4px;
    }

    .clearfix:after {
      content: "";
      display: table;
      clear: both;
    }
  </style>
</head>
<body>
  <table class="layout-table">
    <tr>
      <!-- Sidebar -->
      <td class="sidebar">
        ${props.photo ? `
        <div class="photo-container">
          <img src="${props.photo}" class="photo" alt="">
        </div>
        ` : ''}

        <div class="sidebar-section">
          <div class="sidebar-title">${labels.contact}</div>
          ${props.contact.email ? `<div class="contact-item"><span class="contact-icon">@</span>${props.contact.email}</div>` : ''}
          ${props.contact.phone ? `<div class="contact-item"><span class="contact-icon">#</span>${props.contact.phone}</div>` : ''}
          ${props.contact.location ? `<div class="contact-item"><span class="contact-icon">*</span>${props.contact.location}</div>` : ''}
          ${props.contact.linkedin ? `<div class="contact-item"><span class="contact-icon">in</span>LinkedIn</div>` : ''}
          ${props.contact.github ? `<div class="contact-item"><span class="contact-icon">&lt;&gt;</span>GitHub</div>` : ''}
        </div>

        ${props.skills.length > 0 ? `
        <div class="sidebar-section">
          <div class="sidebar-title">${labels.skills}</div>
          ${props.skills.map(skill => `
          <div class="skill-item">
            <div class="skill-name">${skill.name}</div>
            <div class="skill-bar-bg">
              <div class="skill-bar" style="width: ${skill.levelScore}%; background: ${SKILL_COLORS[skill.level]};"></div>
            </div>
          </div>
          `).join('')}
        </div>
        ` : ''}

        ${props.education.length > 0 ? `
        <div class="sidebar-section">
          <div class="sidebar-title">${labels.education}</div>
          ${props.education.map(edu => `
          <div class="edu-item">
            <div class="edu-degree">${edu.degree}</div>
            <div class="edu-school">${edu.institution}</div>
            <div class="edu-date">${edu.startDate || ''} - ${edu.endDate || ''}</div>
          </div>
          `).join('')}
        </div>
        ` : ''}
      </td>

      <!-- Main Content -->
      <td class="main-content">
        <div class="header">
          <div class="name">${props.contact.fullName}</div>
          ${props.summary ? `
          <div class="summary-title">${labels.summary}</div>
          <p class="summary-text">${props.summary}</p>
          ` : ''}
        </div>

        ${props.experience.length > 0 ? `
        <div class="section">
          <div class="section-title">${labels.experience}</div>
          ${props.experience.map(exp => `
          <div class="exp-item clearfix">
            <span class="exp-date">${exp.startDate} - ${exp.endDate || labels.present}</span>
            <div class="exp-title">${exp.title}</div>
            <div class="exp-company">${exp.company}</div>
            ${exp.bullets.length > 0 ? `
            <ul class="exp-bullets">
              ${exp.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
            ` : ''}
          </div>
          `).join('')}
        </div>
        ` : ''}

        ${props.projects && props.projects.length > 0 ? `
        <div class="section">
          <div class="section-title">${labels.projects}</div>
          ${props.projects.map(proj => `
          <div class="project-item">
            <div class="project-name">${proj.name}</div>
            <p class="project-desc">${proj.description}</p>
            ${proj.technologies.length > 0 ? `
            <div class="tech-tags">
              ${proj.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('')}
            </div>
            ` : ''}
          </div>
          `).join('')}
        </div>
        ` : ''}
      </td>
    </tr>
  </table>
</body>
</html>`;
}
