'use client';

import { OptimizedCV } from '@/types/cv-optimizer';
import { Language } from '@/types';
import { translations } from '@/lib/translations';
import SkillLevelBar from './SkillLevelBar';

interface OptimizedCVViewProps {
  cv: OptimizedCV;
  language: Language;
  onDownloadPdf?: () => void;
  isDownloading?: boolean;
}

export default function OptimizedCVView({
  cv,
  language,
  onDownloadPdf,
  isDownloading = false,
}: OptimizedCVViewProps) {
  const t = translations[language];

  return (
    <div className="space-y-6">
      {/* Contact Section */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          {t.section.contact}
        </h3>
        <div className="bg-slate-700/50 rounded-lg p-4">
          <h4 className="text-xl font-bold text-white">{cv.contact.fullName}</h4>
          <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-300">
            {cv.contact.email && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {cv.contact.email}
              </span>
            )}
            {cv.contact.phone && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {cv.contact.phone}
              </span>
            )}
            {cv.contact.location && (
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {cv.contact.location}
              </span>
            )}
          </div>
          {(cv.contact.linkedin || cv.contact.github) && (
            <div className="flex gap-4 mt-2">
              {cv.contact.linkedin && (
                <a href={cv.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
                  LinkedIn
                </a>
              )}
              {cv.contact.github && (
                <a href={cv.contact.github} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Summary Section */}
      {cv.summary && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {t.section.summary}
          </h3>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <p className="text-slate-300">{cv.summary}</p>
          </div>
        </section>
      )}

      {/* Skills Section */}
      {cv.skills.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            {t.section.skills}
          </h3>
          <div className="bg-slate-700/50 rounded-lg p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cv.skills.map((skill) => (
                <div key={skill.id} className="space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-200 font-medium">{skill.name}</span>
                    <span className="text-xs text-slate-400">{skill.category}</span>
                  </div>
                  <SkillLevelBar level={skill.level} score={skill.levelScore} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience Section */}
      {cv.experience.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {t.section.experience}
          </h3>
          <div className="space-y-4">
            {cv.experience.map((exp) => (
              <div key={exp.id} className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-white font-semibold">{exp.title}</h4>
                    <p className="text-slate-400">{exp.company}{exp.location ? ` - ${exp.location}` : ''}</p>
                  </div>
                  <span className="text-sm text-slate-400">
                    {exp.startDate} - {exp.isCurrentRole ? t.present : exp.endDate}
                  </span>
                </div>
                {exp.bullets.length > 0 && (
                  <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm mt-3">
                    {exp.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {exp.skillsUsed.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {exp.skillsUsed.map((skill, idx) => (
                      <span key={idx} className="px-2 py-1 bg-slate-600 text-slate-200 rounded text-xs">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects Section */}
      {cv.projects.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            {t.section.projects}
          </h3>
          <div className="space-y-4">
            {cv.projects.map((project) => (
              <div key={project.id} className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-semibold">{project.name}</h4>
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-sm">
                      View
                    </a>
                  )}
                </div>
                <p className="text-slate-300 text-sm">{project.description}</p>
                {project.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="px-2 py-1 bg-blue-900/50 text-blue-200 rounded text-xs">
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

      {/* Education Section */}
      {cv.education.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 14l9-5-9-5-9 5 9 5z" />
              <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
            </svg>
            {t.section.education}
          </h3>
          <div className="space-y-4">
            {cv.education.map((edu) => (
              <div key={edu.id} className="bg-slate-700/50 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-white font-semibold">{edu.degree}</h4>
                    <p className="text-slate-400">{edu.institution}{edu.location ? ` - ${edu.location}` : ''}</p>
                  </div>
                  {(edu.startDate || edu.endDate) && (
                    <span className="text-sm text-slate-400">
                      {edu.startDate && `${edu.startDate} - `}{edu.endDate || t.present}
                    </span>
                  )}
                </div>
                {edu.gpa && (
                  <p className="text-sm text-slate-300 mt-1">GPA: {edu.gpa}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications Section */}
      {cv.certifications.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            {t.section.certifications}
          </h3>
          <div className="space-y-2">
            {cv.certifications.map((cert) => (
              <div key={cert.id} className="bg-slate-700/50 rounded-lg p-3 flex justify-between items-center">
                <div>
                  <h4 className="text-white font-medium">{cert.name}</h4>
                  <p className="text-slate-400 text-sm">{cert.issuer}</p>
                </div>
                {cert.date && (
                  <span className="text-sm text-slate-400">{cert.date}</span>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Download PDF Button */}
      {onDownloadPdf && (
        <div className="pt-4 border-t border-slate-700">
          <button
            onClick={onDownloadPdf}
            disabled={isDownloading}
            className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            {isDownloading ? (
              <>
                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {t.downloadingPdf}
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                {t.downloadPdf}
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
