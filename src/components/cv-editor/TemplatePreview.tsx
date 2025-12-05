'use client';

import React, { useMemo } from 'react';
import { EditableCV, SectionType } from '@/types/cv-editor';
import { OptimizedCV } from '@/types/cv-optimizer';
import { Language } from '@/lib/translations';
import { ProfessionalTemplate } from '@/lib/templates/professional';
import { ModernTemplate } from '@/lib/templates/modern';
import { MinimalTemplate } from '@/lib/templates/minimal';
import { CreativeTemplate } from '@/lib/templates/creative';

interface TemplatePreviewProps {
  editableCV: EditableCV;
  scale?: number;
  language: Language;
}

export function TemplatePreview({ editableCV, scale = 1, language }: TemplatePreviewProps) {

  // Merge base CV with customizations
  const mergedData = useMemo(() => {
    const { baseCV, customizations, userPhoto, sectionOrder, hiddenSections } = editableCV;

    // Merge contact info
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

    // Filter and merge experience
    const experience = baseCV.experience
      .map((exp) => {
        const customization = customizations.experience.find((c) => c.id === exp.id);
        if (customization?.isHidden) return null;
        return {
          id: exp.id,
          title: (customization?.overrides?.title as string) || exp.title,
          company: (customization?.overrides?.company as string) || exp.company,
          location: (customization?.overrides?.location as string) ?? exp.location,
          startDate: (customization?.overrides?.startDate as string) || exp.startDate,
          endDate: (customization?.overrides?.endDate as string) ?? exp.endDate,
          isCurrentRole: exp.isCurrentRole,
          bullets: (customization?.overrides?.bullets as string[]) || exp.bullets,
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

    // Filter and merge education
    const education = baseCV.education
      .map((edu) => {
        const customization = customizations.education.find((c) => c.id === edu.id);
        if (customization?.isHidden) return null;
        return {
          id: edu.id,
          degree: (customization?.overrides?.degree as string) || edu.degree,
          institution: (customization?.overrides?.institution as string) || edu.institution,
          location: (customization?.overrides?.location as string) ?? edu.location,
          startDate: (customization?.overrides?.startDate as string) ?? edu.startDate,
          endDate: (customization?.overrides?.endDate as string) ?? edu.endDate,
          gpa: (customization?.overrides?.gpa as string) ?? edu.gpa,
          achievements: (customization?.overrides?.achievements as string[]) || edu.achievements || [],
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

    // Filter and merge skills
    const skills = baseCV.skills
      .map((skill) => {
        const customization = customizations.skills.find((c) => c.id === skill.id);
        if (customization?.isHidden) return null;
        return {
          id: skill.id,
          name: (customization?.overrides?.name as string) || skill.name,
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

    // Filter and merge certifications
    const certifications = (baseCV.certifications || [])
      .map((cert) => {
        const customization = customizations.certifications.find((c) => c.id === cert.id);
        if (customization?.isHidden) return null;
        return {
          id: cert.id,
          name: (customization?.overrides?.name as string) || cert.name,
          issuer: (customization?.overrides?.issuer as string) || cert.issuer,
          date: (customization?.overrides?.date as string) ?? cert.date,
        };
      })
      .filter(Boolean) as Array<{
        id: string;
        name: string;
        issuer: string;
        date: string | null;
      }>;

    // Projects (if available in baseCV)
    const projects = (baseCV as OptimizedCV & { projects?: Array<{ id: string; name: string; description: string; technologies: string[]; link: string | null }> }).projects || [];

    // Get visible section order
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
      sectionOrder: visibleSectionOrder,
    };
  }, [editableCV]);

  const renderTemplate = () => {
    const commonProps = {
      contact: mergedData.contact,
      summary: mergedData.summary,
      experience: mergedData.experience,
      education: mergedData.education,
      skills: mergedData.skills,
      photo: mergedData.photo,
      language,
      sectionOrder: mergedData.sectionOrder,
    };

    switch (editableCV.selectedTemplateId) {
      case 'professional':
        return (
          <ProfessionalTemplate
            {...commonProps}
            certifications={mergedData.certifications}
          />
        );
      case 'modern':
        return (
          <ModernTemplate
            {...commonProps}
            projects={mergedData.projects}
          />
        );
      case 'minimal':
        return (
          <MinimalTemplate
            {...commonProps}
            certifications={mergedData.certifications}
          />
        );
      case 'creative':
        return (
          <CreativeTemplate
            {...commonProps}
            projects={mergedData.projects}
          />
        );
      default:
        return (
          <ProfessionalTemplate
            {...commonProps}
            certifications={mergedData.certifications}
          />
        );
    }
  };

  return (
    <div
      className="template-preview-container origin-top-left"
      style={{
        transform: `scale(${scale})`,
        transformOrigin: 'top center',
      }}
    >
      {renderTemplate()}
    </div>
  );
}

export default TemplatePreview;
