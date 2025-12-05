import { OptimizedCV, SkillLevel } from '@/types/cv-optimizer';

const SKILL_LEVEL_COLORS: Record<SkillLevel, string> = {
  Beginner: '#f97316',
  Intermediate: '#eab308',
  Advanced: '#3b82f6',
  Expert: '#22c55e',
};

const SKILL_LEVEL_LABELS: Record<string, Record<SkillLevel, string>> = {
  tr: {
    Beginner: 'Başlangıç',
    Intermediate: 'Orta',
    Advanced: 'İleri',
    Expert: 'Uzman',
  },
  en: {
    Beginner: 'Beginner',
    Intermediate: 'Intermediate',
    Advanced: 'Advanced',
    Expert: 'Expert',
  },
};

export function generateCVHTML(cv: OptimizedCV): string {
  const lang = cv.language || 'tr';
  const skillLabels = SKILL_LEVEL_LABELS[lang] || SKILL_LEVEL_LABELS.en;

  const sections = {
    tr: {
      summary: 'Profesyonel Özet',
      experience: 'İş Deneyimi',
      education: 'Eğitim',
      skills: 'Beceriler',
      projects: 'Projeler',
      certifications: 'Sertifikalar',
      present: 'Devam Ediyor',
    },
    en: {
      summary: 'Professional Summary',
      experience: 'Work Experience',
      education: 'Education',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
      present: 'Present',
    },
  };

  const labels = sections[lang] || sections.en;

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${cv.contact.fullName} - CV</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', 'Arial', sans-serif;
      font-size: 11pt;
      line-height: 1.4;
      color: #1f2937;
      background: white;
      padding: 40px 50px;
    }

    /* Header */
    .header {
      text-align: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 2px solid #3b82f6;
    }

    .header h1 {
      font-size: 24pt;
      font-weight: 700;
      color: #111827;
      margin-bottom: 8px;
    }

    .contact-info {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
      font-size: 10pt;
      color: #4b5563;
    }

    .contact-info span {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .contact-info a {
      color: #3b82f6;
      text-decoration: none;
    }

    /* Section */
    .section {
      margin-bottom: 20px;
    }

    .section-title {
      font-size: 13pt;
      font-weight: 700;
      color: #1e40af;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 10px;
      padding-bottom: 4px;
      border-bottom: 1px solid #dbeafe;
    }

    /* Summary */
    .summary {
      font-size: 11pt;
      color: #374151;
      text-align: justify;
    }

    /* Experience */
    .experience-item {
      margin-bottom: 14px;
    }

    .experience-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 4px;
    }

    .job-title {
      font-weight: 600;
      font-size: 11pt;
      color: #111827;
    }

    .company {
      font-weight: 500;
      color: #3b82f6;
    }

    .date-location {
      font-size: 10pt;
      color: #6b7280;
    }

    .bullets {
      list-style: none;
      margin-left: 0;
    }

    .bullets li {
      position: relative;
      padding-left: 14px;
      margin-bottom: 3px;
      font-size: 10.5pt;
      color: #374151;
    }

    .bullets li::before {
      content: "•";
      position: absolute;
      left: 0;
      color: #3b82f6;
    }

    /* Skills */
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 8px 24px;
    }

    .skill-item {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .skill-name {
      font-size: 10.5pt;
      min-width: 120px;
    }

    .skill-bar-container {
      flex: 1;
      height: 6px;
      background: #e5e7eb;
      border-radius: 3px;
      overflow: hidden;
    }

    .skill-bar {
      height: 100%;
      border-radius: 3px;
    }

    .skill-level {
      font-size: 9pt;
      font-weight: 500;
      min-width: 60px;
      text-align: right;
    }

    /* Education */
    .education-item {
      margin-bottom: 10px;
    }

    .degree {
      font-weight: 600;
      font-size: 11pt;
      color: #111827;
    }

    .institution {
      color: #3b82f6;
      font-weight: 500;
    }

    .edu-details {
      font-size: 10pt;
      color: #6b7280;
    }

    /* Projects */
    .project-item {
      margin-bottom: 12px;
    }

    .project-name {
      font-weight: 600;
      font-size: 11pt;
      color: #111827;
    }

    .project-description {
      font-size: 10.5pt;
      color: #374151;
      margin: 4px 0;
    }

    .technologies {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 4px;
    }

    .tech-tag {
      font-size: 9pt;
      background: #dbeafe;
      color: #1e40af;
      padding: 2px 8px;
      border-radius: 3px;
    }

    /* Certifications */
    .cert-item {
      margin-bottom: 8px;
    }

    .cert-name {
      font-weight: 600;
      font-size: 10.5pt;
    }

    .cert-issuer {
      font-size: 10pt;
      color: #6b7280;
    }

    /* ATS Score Badge */
    .ats-badge {
      position: absolute;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #22c55e, #16a34a);
      color: white;
      padding: 8px 14px;
      border-radius: 8px;
      font-size: 10pt;
      font-weight: 600;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    @media print {
      body {
        padding: 0;
      }
      .ats-badge {
        display: none;
      }
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${cv.contact.fullName}</h1>
    <div class="contact-info">
      ${cv.contact.email ? `<span>📧 ${cv.contact.email}</span>` : ''}
      ${cv.contact.phone ? `<span>📱 ${cv.contact.phone}</span>` : ''}
      ${cv.contact.location ? `<span>📍 ${cv.contact.location}</span>` : ''}
      ${cv.contact.linkedin ? `<span><a href="${cv.contact.linkedin}">LinkedIn</a></span>` : ''}
      ${cv.contact.github ? `<span><a href="${cv.contact.github}">GitHub</a></span>` : ''}
      ${cv.contact.website ? `<span><a href="${cv.contact.website}">Website</a></span>` : ''}
    </div>
  </div>

  ${cv.summary ? `
  <div class="section">
    <h2 class="section-title">${labels.summary}</h2>
    <p class="summary">${cv.summary}</p>
  </div>
  ` : ''}

  ${cv.experience.length > 0 ? `
  <div class="section">
    <h2 class="section-title">${labels.experience}</h2>
    ${cv.experience.map(exp => `
    <div class="experience-item">
      <div class="experience-header">
        <div>
          <span class="job-title">${exp.title}</span>
          ${exp.company ? ` | <span class="company">${exp.company}</span>` : ''}
        </div>
        <span class="date-location">
          ${exp.startDate}${exp.endDate ? ` - ${exp.endDate}` : ` - ${labels.present}`}
          ${exp.location ? ` | ${exp.location}` : ''}
        </span>
      </div>
      ${exp.bullets.length > 0 ? `
      <ul class="bullets">
        ${exp.bullets.map(bullet => `<li>${bullet}</li>`).join('')}
      </ul>
      ` : ''}
    </div>
    `).join('')}
  </div>
  ` : ''}

  ${cv.skills.length > 0 ? `
  <div class="section">
    <h2 class="section-title">${labels.skills}</h2>
    <div class="skills-grid">
      ${cv.skills.map(skill => `
      <div class="skill-item">
        <span class="skill-name">${skill.name}</span>
        <div class="skill-bar-container">
          <div class="skill-bar" style="width: ${skill.levelScore}%; background: ${SKILL_LEVEL_COLORS[skill.level]};"></div>
        </div>
        <span class="skill-level" style="color: ${SKILL_LEVEL_COLORS[skill.level]};">${skillLabels[skill.level]}</span>
      </div>
      `).join('')}
    </div>
  </div>
  ` : ''}

  ${cv.education.length > 0 ? `
  <div class="section">
    <h2 class="section-title">${labels.education}</h2>
    ${cv.education.map(edu => `
    <div class="education-item">
      <div>
        <span class="degree">${edu.degree}</span>
        ${edu.institution ? ` | <span class="institution">${edu.institution}</span>` : ''}
      </div>
      <div class="edu-details">
        ${edu.startDate || edu.endDate ? `${edu.startDate || ''} - ${edu.endDate || ''}` : ''}
        ${edu.location ? ` | ${edu.location}` : ''}
        ${edu.gpa ? ` | GPA: ${edu.gpa}` : ''}
      </div>
      ${edu.achievements.length > 0 ? `
      <ul class="bullets">
        ${edu.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
      </ul>
      ` : ''}
    </div>
    `).join('')}
  </div>
  ` : ''}

  ${cv.projects && cv.projects.length > 0 ? `
  <div class="section">
    <h2 class="section-title">${labels.projects}</h2>
    ${cv.projects.map(proj => `
    <div class="project-item">
      <span class="project-name">${proj.name}</span>
      ${proj.url ? ` <a href="${proj.url}" style="font-size: 10pt; color: #3b82f6;">🔗</a>` : ''}
      <p class="project-description">${proj.description}</p>
      ${proj.technologies.length > 0 ? `
      <div class="technologies">
        ${proj.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
      ` : ''}
    </div>
    `).join('')}
  </div>
  ` : ''}

  ${cv.certifications && cv.certifications.length > 0 ? `
  <div class="section">
    <h2 class="section-title">${labels.certifications}</h2>
    ${cv.certifications.map(cert => `
    <div class="cert-item">
      <span class="cert-name">${cert.name}</span>
      <span class="cert-issuer"> - ${cert.issuer}${cert.date ? ` (${cert.date})` : ''}</span>
    </div>
    `).join('')}
  </div>
  ` : ''}

</body>
</html>`;
}
