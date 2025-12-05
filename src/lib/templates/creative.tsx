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
  projects: Array<{
    id: string;
    name: string;
    description: string;
    technologies: string[];
    link: string | null;
  }>;
  photo: string | null;
  language: 'tr' | 'en';
  sectionOrder: string[];
}

const SKILL_COLORS: Record<SkillLevel, string> = {
  Beginner: '#f97316',
  Intermediate: '#eab308',
  Advanced: '#a78bfa',
  Expert: '#7c3aed',
};

const LABELS = {
  tr: {
    summary: 'Hakkımda',
    experience: 'Deneyim',
    education: 'Eğitim',
    skills: 'Yetenekler',
    projects: 'Projeler',
    present: 'Devam Ediyor',
  },
  en: {
    summary: 'About Me',
    experience: 'Experience',
    education: 'Education',
    skills: 'Skills',
    projects: 'Projects',
    present: 'Present',
  },
};

export function CreativeTemplate({
  contact,
  summary,
  experience,
  education,
  skills,
  projects,
  photo,
  language,
  sectionOrder,
}: TemplateProps) {
  const labels = LABELS[language];

  const renderSection = (sectionType: string) => {
    switch (sectionType) {
      case 'summary':
        return summary ? (
          <div key="summary" className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-3 flex items-center gap-2">
              <span className="w-8 h-1 bg-purple-600 rounded" />
              {labels.summary}
            </h2>
            <p className="text-gray-600 leading-relaxed italic border-l-4 border-purple-200 pl-4">
              {summary}
            </p>
          </div>
        ) : null;

      case 'experience':
        return experience.length > 0 ? (
          <div key="experience" className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-purple-600 rounded" />
              {labels.experience}
            </h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={exp.id} className="relative pl-6 border-l-2 border-purple-200">
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-purple-600 rounded-full" />
                  <div className="mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{exp.title}</h3>
                    <p className="text-purple-600 font-medium">{exp.company}</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    {exp.startDate} — {exp.endDate || labels.present}
                    {exp.location && ` | ${exp.location}`}
                  </p>
                  {exp.bullets.length > 0 && (
                    <ul className="space-y-1">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx} className="text-gray-600 text-sm flex gap-2">
                          <span className="text-purple-400">→</span>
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

      case 'skills':
        return skills.length > 0 ? (
          <div key="skills" className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-purple-600 rounded" />
              {labels.skills}
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: `${SKILL_COLORS[skill.level]}20`,
                    color: SKILL_COLORS[skill.level],
                    border: `2px solid ${SKILL_COLORS[skill.level]}`,
                  }}
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'projects':
        return projects && projects.length > 0 ? (
          <div key="projects" className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-purple-600 rounded" />
              {labels.projects}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 bg-gradient-to-br from-purple-50 to-white border border-purple-100 rounded-lg"
                >
                  <h3 className="font-bold text-gray-900 mb-1">{project.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{project.description}</p>
                  {project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'education':
        return education.length > 0 ? (
          <div key="education" className="mb-8">
            <h2 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
              <span className="w-8 h-1 bg-purple-600 rounded" />
              {labels.education}
            </h2>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="flex gap-4 items-start">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 font-bold text-lg">
                    🎓
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                    <p className="text-purple-600">{edu.institution}</p>
                    {(edu.startDate || edu.endDate) && (
                      <p className="text-sm text-gray-500">
                        {edu.startDate || ''} — {edu.endDate || ''}
                      </p>
                    )}
                  </div>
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
    <div className="bg-white max-w-[210mm] mx-auto shadow-lg" style={{ minHeight: '297mm' }}>
      {/* Creative Header */}
      <header className="relative bg-gradient-to-r from-purple-600 to-purple-800 text-white p-8 pb-16">
        <div className="text-center">
          {photo && (
            <img
              src={photo}
              alt={contact.fullName}
              className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg mx-auto mb-4"
            />
          )}
          <h1 className="text-4xl font-bold mb-2">{contact.fullName}</h1>
          <div className="flex flex-wrap justify-center gap-4 text-purple-100">
            {contact.email && <span>✉️ {contact.email}</span>}
            {contact.phone && <span>📱 {contact.phone}</span>}
            {contact.location && <span>📍 {contact.location}</span>}
          </div>
          <div className="flex justify-center gap-4 mt-2">
            {contact.linkedin && (
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">LinkedIn</span>
            )}
            {contact.github && (
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">GitHub</span>
            )}
            {contact.website && (
              <span className="bg-white/20 px-3 py-1 rounded-full text-sm">Portfolio</span>
            )}
          </div>
        </div>
        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-white" style={{
          clipPath: 'polygon(0 100%, 100% 100%, 100% 0, 75% 100%, 50% 0, 25% 100%, 0 0)'
        }} />
      </header>

      {/* Content */}
      <main className="p-8 pt-4">
        {sectionOrder
          .filter((s) => s !== 'contact' && s !== 'photo')
          .map((section) => renderSection(section))}
      </main>
    </div>
  );
}

// PDF-optimized HTML generation - Creative design with proper PDF rendering
export function generateCreativeHTML(props: TemplateProps): string {
  const labels = LABELS[props.language];

  // Contact info parts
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
      margin: 0;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
      font-size: 10pt;
      line-height: 1.5;
      color: #1f2937;
      background: #ffffff;
    }

    /* Header with gradient background */
    .header {
      background: #7c3aed;
      color: white;
      padding: 35px 40px 30px;
      text-align: center;
    }

    .header-inner {
      max-width: 100%;
    }

    .photo-container {
      margin-bottom: 15px;
    }

    .photo {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      border: 3px solid white;
      object-fit: cover;
    }

    .name {
      font-size: 26pt;
      font-weight: 700;
      margin-bottom: 10px;
      letter-spacing: 1px;
    }

    .contact-info {
      font-size: 10pt;
      color: #e9d5ff;
      margin-bottom: 8px;
    }

    .contact-info span {
      margin: 0 8px;
    }

    .links {
      margin-top: 10px;
    }

    .link-badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.2);
      padding: 4px 14px;
      border-radius: 15px;
      font-size: 9pt;
      margin: 0 3px;
    }

    /* Wave decoration using border trick */
    .wave-decoration {
      height: 20px;
      background: white;
      position: relative;
      margin-top: -1px;
    }

    .wave-decoration:before {
      content: "";
      position: absolute;
      top: -20px;
      left: 0;
      right: 0;
      height: 20px;
      background: #7c3aed;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 85% 50%, 70% 100%, 55% 50%, 40% 100%, 25% 50%, 10% 100%, 0 50%);
    }

    /* Content area */
    .content {
      padding: 20px 40px 30px;
    }

    /* Section styling */
    .section {
      margin-bottom: 22px;
      page-break-inside: avoid;
    }

    .section-title {
      font-size: 13pt;
      font-weight: 700;
      color: #7c3aed;
      margin-bottom: 12px;
      padding-bottom: 6px;
      border-bottom: 3px solid #7c3aed;
      display: inline-block;
    }

    .section-title-bar {
      display: inline-block;
      width: 30px;
      height: 3px;
      background: #7c3aed;
      margin-right: 10px;
      vertical-align: middle;
    }

    /* Summary */
    .summary-text {
      font-size: 10pt;
      line-height: 1.7;
      color: #4b5563;
      font-style: italic;
      border-left: 4px solid #ddd6fe;
      padding-left: 15px;
      margin-left: 5px;
    }

    /* Experience timeline */
    .exp-item {
      position: relative;
      padding-left: 25px;
      margin-bottom: 18px;
      border-left: 2px solid #ddd6fe;
      page-break-inside: avoid;
    }

    .exp-dot {
      position: absolute;
      left: -7px;
      top: 3px;
      width: 12px;
      height: 12px;
      background: #7c3aed;
      border-radius: 50%;
    }

    .exp-title {
      font-size: 12pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 2px;
    }

    .exp-company {
      font-size: 10pt;
      color: #7c3aed;
      font-weight: 600;
      margin-bottom: 3px;
    }

    .exp-meta {
      font-size: 9pt;
      color: #6b7280;
      margin-bottom: 8px;
    }

    .exp-bullets {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .exp-bullets li {
      font-size: 10pt;
      color: #374151;
      margin-bottom: 4px;
      padding-left: 15px;
      position: relative;
    }

    .exp-bullets li:before {
      content: ">";
      position: absolute;
      left: 0;
      color: #a78bfa;
      font-weight: bold;
    }

    /* Skills */
    .skills-container {
      line-height: 2.2;
    }

    .skill-tag {
      display: inline-block;
      padding: 5px 14px;
      margin: 3px 4px 3px 0;
      border-radius: 20px;
      font-size: 9pt;
      font-weight: 500;
    }

    .skill-beginner {
      background: #fff7ed;
      color: #c2410c;
      border: 1.5px solid #f97316;
    }

    .skill-intermediate {
      background: #fefce8;
      color: #a16207;
      border: 1.5px solid #eab308;
    }

    .skill-advanced {
      background: #f5f3ff;
      color: #6d28d9;
      border: 1.5px solid #a78bfa;
    }

    .skill-expert {
      background: #ede9fe;
      color: #5b21b6;
      border: 1.5px solid #7c3aed;
    }

    /* Projects */
    .projects-grid {
      width: 100%;
      border-collapse: separate;
      border-spacing: 10px 8px;
    }

    .project-card {
      background: #faf5ff;
      border: 1px solid #ede9fe;
      border-radius: 8px;
      padding: 12px 15px;
      vertical-align: top;
      width: 48%;
    }

    .project-name {
      font-size: 11pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 4px;
    }

    .project-desc {
      font-size: 9pt;
      color: #4b5563;
      margin-bottom: 8px;
      line-height: 1.5;
    }

    .project-tech {
      display: inline-block;
      font-size: 8pt;
      padding: 2px 8px;
      background: #ede9fe;
      color: #7c3aed;
      border-radius: 4px;
      margin-right: 4px;
      margin-bottom: 4px;
    }

    /* Education */
    .edu-item {
      margin-bottom: 14px;
      page-break-inside: avoid;
    }

    .edu-table {
      width: 100%;
    }

    .edu-icon-cell {
      width: 45px;
      vertical-align: top;
      padding-right: 12px;
    }

    .edu-icon {
      width: 40px;
      height: 40px;
      background: #ede9fe;
      border-radius: 8px;
      text-align: center;
      line-height: 40px;
      color: #7c3aed;
      font-weight: bold;
      font-size: 14pt;
    }

    .edu-degree {
      font-size: 11pt;
      font-weight: 700;
      color: #111827;
    }

    .edu-institution {
      font-size: 10pt;
      color: #7c3aed;
      font-weight: 500;
    }

    .edu-date {
      font-size: 9pt;
      color: #6b7280;
    }

    /* Certifications */
    .cert-item {
      margin-bottom: 8px;
      padding-left: 12px;
      border-left: 3px solid #a78bfa;
    }

    .cert-name {
      font-size: 10pt;
      font-weight: 600;
      color: #111827;
    }

    .cert-issuer {
      font-size: 9pt;
      color: #6b7280;
    }

    .cert-date {
      font-size: 8pt;
      color: #9ca3af;
    }
  </style>
</head>
<body>
  <!-- Header -->
  <div class="header">
    <div class="header-inner">
      ${props.photo ? `
      <div class="photo-container">
        <img src="${props.photo}" class="photo" alt="Photo">
      </div>
      ` : ''}
      <div class="name">${props.contact.fullName}</div>
      <div class="contact-info">
        ${contactParts.map((item, i) => `${i > 0 ? '<span>|</span>' : ''}${item}`).join('')}
      </div>
      ${links.length > 0 ? `
      <div class="links">
        ${links.map(link => `<span class="link-badge">${link}</span>`).join('')}
      </div>
      ` : ''}
    </div>
  </div>

  <!-- Wave decoration -->
  <div class="wave-decoration"></div>

  <!-- Content -->
  <div class="content">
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
      <div class="exp-item">
        <div class="exp-dot"></div>
        <div class="exp-title">${exp.title}</div>
        <div class="exp-company">${exp.company}</div>
        <div class="exp-meta">${exp.startDate} - ${exp.endDate || labels.present}${exp.location ? ` | ${exp.location}` : ''}</div>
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
      <div class="skills-container">
        ${props.skills.map(skill => {
          const levelClass = skill.level.toLowerCase().replace(' ', '-');
          return `<span class="skill-tag skill-${levelClass}">${skill.name}</span>`;
        }).join('')}
      </div>
    </div>
    ` : ''}

    <!-- Projects -->
    ${props.projects && props.projects.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.projects}</div>
      <table class="projects-grid">
        <tr>
          ${props.projects.map((project, index) => `
          ${index > 0 && index % 2 === 0 ? '</tr><tr>' : ''}
          <td class="project-card">
            <div class="project-name">${project.name}</div>
            <div class="project-desc">${project.description}</div>
            ${project.technologies.length > 0 ? `
            <div>
              ${project.technologies.map(t => `<span class="project-tech">${t}</span>`).join('')}
            </div>
            ` : ''}
          </td>
          `).join('')}
          ${props.projects.length % 2 === 1 ? '<td></td>' : ''}
        </tr>
      </table>
    </div>
    ` : ''}

    <!-- Education -->
    ${props.education.length > 0 ? `
    <div class="section">
      <div class="section-title">${labels.education}</div>
      ${props.education.map(edu => `
      <div class="edu-item">
        <table class="edu-table">
          <tr>
            <td class="edu-icon-cell">
              <div class="edu-icon">E</div>
            </td>
            <td>
              <div class="edu-degree">${edu.degree}</div>
              <div class="edu-institution">${edu.institution}</div>
              ${(edu.startDate || edu.endDate) ? `<div class="edu-date">${edu.startDate || ''} - ${edu.endDate || ''}</div>` : ''}
            </td>
          </tr>
        </table>
      </div>
      `).join('')}
    </div>
    ` : ''}
  </div>
</body>
</html>`;
}
