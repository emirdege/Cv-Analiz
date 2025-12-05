import puppeteer from 'puppeteer';
import { EditableCV } from '@/types/cv-editor';
import { OptimizedCV } from '@/types/cv-optimizer';
import { generateProfessionalHTML } from './templates/professional';
import { generateModernHTML } from './templates/modern';
import { generateMinimalHTML } from './templates/minimal';
import { generateCreativeHTML } from './templates/creative';

export interface TemplatePDFRequest {
  editableCV: EditableCV;
}

export interface PDFGenerationResult {
  success: true;
  pdf: Buffer;
  filename: string;
}

export interface PDFGenerationError {
  success: false;
  error: string;
}

export type PDFResult = PDFGenerationResult | PDFGenerationError;

// Merge editableCV data to get final CV props
function mergeEditableCVData(editableCV: EditableCV) {
  const { baseCV, customizations, userPhoto, sectionOrder, hiddenSections } = editableCV;

  // Merge contact
  const contact = {
    fullName: customizations.contact.fullName || baseCV.contact.fullName,
    email: customizations.contact.email ?? baseCV.contact.email,
    phone: customizations.contact.phone ?? baseCV.contact.phone,
    location: customizations.contact.location ?? baseCV.contact.location,
    linkedin: customizations.contact.linkedin ?? baseCV.contact.linkedin,
    github: customizations.contact.github ?? baseCV.contact.github,
    website: customizations.contact.website ?? baseCV.contact.website,
  };

  // Merge summary
  const summary = customizations.summary !== null
    ? customizations.summary
    : baseCV.summary;

  // Merge experience
  const experience = baseCV.experience
    .map((exp) => {
      const custom = customizations.experience.find((c) => c.id === exp.id);
      if (custom?.isHidden) return null;
      return {
        id: exp.id,
        title: (custom?.overrides?.title as string) || exp.title,
        company: (custom?.overrides?.company as string) || exp.company,
        location: (custom?.overrides?.location as string) ?? exp.location,
        startDate: (custom?.overrides?.startDate as string) || exp.startDate,
        endDate: (custom?.overrides?.endDate as string) ?? exp.endDate,
        isCurrentRole: exp.isCurrentRole,
        bullets: (custom?.overrides?.bullets as string[]) || exp.bullets,
      };
    })
    .filter(Boolean) as Array<{
      id: string;
      title: string;
      company: string;
      location: string | null;
      startDate: string;
      endDate: string | null;
      isCurrentRole: boolean;
      bullets: string[];
    }>;

  // Merge education
  const education = baseCV.education
    .map((edu) => {
      const custom = customizations.education.find((c) => c.id === edu.id);
      if (custom?.isHidden) return null;
      return {
        id: edu.id,
        degree: (custom?.overrides?.degree as string) || edu.degree,
        institution: (custom?.overrides?.institution as string) || edu.institution,
        location: (custom?.overrides?.location as string) ?? edu.location,
        startDate: (custom?.overrides?.startDate as string) ?? edu.startDate,
        endDate: (custom?.overrides?.endDate as string) ?? edu.endDate,
        gpa: (custom?.overrides?.gpa as string) ?? edu.gpa,
        achievements: (custom?.overrides?.achievements as string[]) || edu.achievements || [],
      };
    })
    .filter(Boolean) as Array<{
      id: string;
      degree: string;
      institution: string;
      location: string | null;
      startDate: string | null;
      endDate: string | null;
      gpa: string | null;
      achievements: string[];
    }>;

  // Merge skills
  const skills = baseCV.skills
    .map((skill) => {
      const custom = customizations.skills.find((c) => c.id === skill.id);
      if (custom?.isHidden) return null;
      return {
        id: skill.id,
        name: (custom?.overrides?.name as string) || skill.name,
        level: skill.level,
        levelScore: skill.levelScore,
      };
    })
    .filter(Boolean) as Array<{
      id: string;
      name: string;
      level: typeof baseCV.skills[0]['level'];
      levelScore: number;
    }>;

  // Merge certifications
  const certifications = (baseCV.certifications || [])
    .map((cert) => {
      const custom = customizations.certifications.find((c) => c.id === cert.id);
      if (custom?.isHidden) return null;
      return {
        id: cert.id,
        name: (custom?.overrides?.name as string) || cert.name,
        issuer: (custom?.overrides?.issuer as string) || cert.issuer,
        date: (custom?.overrides?.date as string) ?? cert.date,
      };
    })
    .filter(Boolean) as Array<{
      id: string;
      name: string;
      issuer: string;
      date: string | null;
    }>;

  // Projects
  const projects = (baseCV.projects || []).map((proj) => ({
    id: proj.id,
    name: proj.name,
    description: proj.description,
    technologies: proj.technologies || [],
    link: null,
  }));

  // Filter visible sections
  const visibleSectionOrder = sectionOrder.filter(
    (section) => !hiddenSections.includes(section)
  );

  return {
    contact,
    summary,
    experience,
    education,
    skills,
    certifications,
    projects,
    photo: userPhoto?.croppedDataUrl || null,
    language: baseCV.language as 'tr' | 'en',
    sectionOrder: visibleSectionOrder,
  };
}

// Generate HTML based on template
function generateTemplateHTML(editableCV: EditableCV): string {
  const data = mergeEditableCVData(editableCV);
  const templateId = editableCV.selectedTemplateId;

  switch (templateId) {
    case 'professional':
      return generateProfessionalHTML(data);
    case 'modern':
      return generateModernHTML(data);
    case 'minimal':
      return generateMinimalHTML(data);
    case 'creative':
      return generateCreativeHTML(data);
    default:
      return generateProfessionalHTML(data);
  }
}

export async function generateTemplatePDF(editableCV: EditableCV): Promise<PDFResult> {
  let browser = null;

  try {
    // Generate HTML from selected template
    const html = generateTemplateHTML(editableCV);

    // Launch puppeteer
    browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-dev-shm-usage',
        '--disable-gpu',
      ],
    });

    const page = await browser.newPage();

    // Set content
    await page.setContent(html, {
      waitUntil: 'networkidle0',
    });

    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0',
        right: '0',
        bottom: '0',
        left: '0',
      },
    });

    await browser.close();

    // Generate filename
    const mergedData = mergeEditableCVData(editableCV);
    const sanitizedName = mergedData.contact.fullName
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_');
    const templateName = editableCV.selectedTemplateId.charAt(0).toUpperCase() +
                         editableCV.selectedTemplateId.slice(1);
    const filename = `${sanitizedName}_CV_${templateName}.pdf`;

    return {
      success: true,
      pdf: Buffer.from(pdfBuffer),
      filename,
    };
  } catch (error) {
    if (browser) {
      await browser.close();
    }

    console.error('PDF generation error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Failed to generate PDF',
    };
  }
}
