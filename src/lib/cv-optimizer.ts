import { OptimizedCV, SkillCategory, generateId } from '@/types/cv-optimizer';
import { Language } from '@/types';

// Skill level criteria for AI prompt
const SKILL_LEVEL_CRITERIA = {
  tr: `
Beceri Seviyesi Kriterleri:
- Expert (Uzman): 5+ yıl deneyim, proje liderliği, mentorluk, derin uzmanlık
- Advanced (İleri): 3-5 yıl deneyim, önemli proje katkıları, kompleks implementasyonlar
- Intermediate (Orta): 1-3 yıl deneyim, düzenli kullanım, standart implementasyonlar
- Beginner (Başlangıç): <1 yıl deneyim, temel kullanım, öğrenme aşaması

Seviye belirlerken:
- Proje açıklamalarındaki detay seviyesine bak
- Yıl sayısına ve sorumluluk seviyesine dikkat et
- Eğer kesin belirlenemiyorsa "Intermediate" (50 puan) kullan`,
  en: `
Skill Level Criteria:
- Expert: 5+ years experience, project leadership, mentoring, deep specialization
- Advanced: 3-5 years experience, significant project contributions, complex implementations
- Intermediate: 1-3 years experience, regular usage, standard implementations
- Beginner: <1 year experience, basic usage, learning phase

When determining levels:
- Look at detail level in project descriptions
- Pay attention to years and responsibility level
- If uncertain, use "Intermediate" (50 points)`,
};

// JSON output format for AI
const JSON_OUTPUT_FORMAT = `{
  "contact": {
    "fullName": "string",
    "email": "string | null",
    "phone": "string | null",
    "location": "string | null",
    "linkedin": "string | null",
    "github": "string | null",
    "website": "string | null"
  },
  "summary": "Profesyonel özet (2-3 cümle)",
  "experience": [
    {
      "title": "Pozisyon",
      "company": "Şirket",
      "location": "Şehir | null",
      "startDate": "Oca 2020",
      "endDate": "Ara 2023 | null (devam ediyorsa)",
      "isCurrentRole": true/false,
      "bullets": ["Eylem fiili ile başlayan, metrikli başarılar"],
      "skillsUsed": ["Bu pozisyonda kullanılan beceriler"]
    }
  ],
  "education": [
    {
      "degree": "Derece",
      "institution": "Kurum",
      "location": "Şehir | null",
      "startDate": "string | null",
      "endDate": "string | null",
      "gpa": "string | null (3.5+ ise)",
      "achievements": ["Başarılar"]
    }
  ],
  "skills": [
    {
      "name": "Beceri Adı",
      "level": "Beginner | Intermediate | Advanced | Expert",
      "levelScore": 0-100,
      "category": "Programming Languages | Frameworks & Libraries | Databases | Cloud & DevOps | Tools & Platforms | Soft Skills | Languages | Other"
    }
  ],
  "projects": [
    {
      "name": "Proje Adı",
      "description": "Etki odaklı açıklama (1-2 cümle)",
      "technologies": ["Kullanılan teknolojiler"],
      "url": "string | null",
      "highlights": ["Önemli başarılar"]
    }
  ],
  "certifications": [
    {
      "name": "Sertifika Adı",
      "issuer": "Veren Kurum",
      "date": "string | null",
      "expiryDate": "string | null",
      "credentialId": "string | null"
    }
  ],
  "originalAtsScore": 0-100,
  "optimizedAtsScore": 0-100,
  "improvements": ["Yapılan iyileştirme 1", "Yapılan iyileştirme 2", ...]
}`;

// System prompts for optimization
export const OPTIMIZATION_SYSTEM_PROMPTS = {
  tr: `Sen uzman bir CV optimizasyon ve ATS (Başvuru Takip Sistemi) uzmanısın.
Görevin CV'leri analiz etmek, yeniden yazmak ve ATS uyumluluğunu maksimize etmek.

GÖREVLER:
1. CV'deki tüm bilgileri çıkar ve yapılandır
2. Zayıf ifadeleri güçlü, eylem odaklı ifadelere dönüştür
3. Her beceri için seviye belirle (proje ve deneyimlere göre)
4. ATS için keyword optimizasyonu yap
5. Profesyonel özet oluştur
6. Metrikler ve başarılar ekle (mümkün olduğunda)

${SKILL_LEVEL_CRITERIA.tr}

KURALLAR:
- TÜM gerçek bilgileri (isim, tarih, şirket, pozisyon) KORU
- Sadece ifade ve sunum şeklini iyileştir
- Her madde eylem fiili ile başlamalı
- Mümkün olduğunda sayısal metrikler kullan
- ATS dostu keyword'ler ekle
- SADECE geçerli JSON formatında yanıt ver

ÇIKTI FORMATI:
${JSON_OUTPUT_FORMAT}

TÜM YANITLAR TÜRKÇE OLMALI.`,

  en: `You are an expert CV optimizer and ATS (Applicant Tracking System) specialist.
Your task is to analyze resumes, rewrite them, and maximize ATS compatibility.

TASKS:
1. Extract and structure all information from the CV
2. Transform weak statements into strong, action-oriented statements
3. Determine skill levels based on projects and experience
4. Optimize keywords for ATS
5. Create professional summary
6. Add metrics and achievements (where possible)

${SKILL_LEVEL_CRITERIA.en}

RULES:
- PRESERVE all factual information (name, dates, companies, positions)
- Only improve phrasing and presentation
- Each bullet should start with action verb
- Use quantifiable metrics where possible
- Add ATS-friendly keywords
- Respond with ONLY valid JSON format

OUTPUT FORMAT:
${JSON_OUTPUT_FORMAT}

ALL RESPONSES MUST BE IN ENGLISH.`,
};

// Build the optimization prompt
export function buildOptimizationPrompt(
  resumeText: string,
  targetRole: string | null,
  language: Language
): string {
  const roleContext = targetRole
    ? language === 'tr'
      ? `\nHEDEF POZİSYON: ${targetRole}\nBu pozisyon için özellikle optimize et ve ilgili keyword'leri vurgula.`
      : `\nTARGET ROLE: ${targetRole}\nOptimize specifically for this role and emphasize relevant keywords.`
    : '';

  const prompt =
    language === 'tr'
      ? `Aşağıdaki CV'yi analiz et ve optimize et:${roleContext}\n\n---\n${resumeText}\n---\n\nYukarıdaki CV'yi JSON formatında optimize edilmiş olarak döndür.`
      : `Analyze and optimize the following CV:${roleContext}\n\n---\n${resumeText}\n---\n\nReturn the optimized CV in JSON format.`;

  return prompt;
}

// Parse and validate AI response
export function parseOptimizationResponse(
  response: string,
  language: Language,
  originalAtsScore?: number
): OptimizedCV {
  // Try to extract JSON from the response
  const jsonMatch = response.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON found in response');
  }

  const parsed = JSON.parse(jsonMatch[0]);

  // Validate required fields
  if (!parsed.contact || !parsed.contact.fullName) {
    throw new Error('Missing contact information');
  }

  // Ensure skill scores match levels
  const normalizeSkills = (skills: Array<{
    name: string;
    level: string;
    levelScore?: number;
    category: string;
  }>) => {
    return (skills || []).map((skill) => {
      let levelScore = skill.levelScore || 50;
      const level = skill.level || 'Intermediate';

      // Ensure score matches level
      if (level === 'Beginner' && levelScore > 39) levelScore = 25;
      if (level === 'Intermediate' && (levelScore < 40 || levelScore > 69)) levelScore = 50;
      if (level === 'Advanced' && (levelScore < 70 || levelScore > 89)) levelScore = 75;
      if (level === 'Expert' && levelScore < 90) levelScore = 100;

      return {
        id: generateId(),
        name: skill.name,
        level: level as 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert',
        levelScore,
        category: (skill.category || 'Other') as SkillCategory,
      };
    });
  };

  // Build the optimized CV object
  const optimizedCV: OptimizedCV = {
    originalAtsScore: originalAtsScore ?? parsed.originalAtsScore ?? 50,
    optimizedAtsScore: Math.min(100, Math.max(0, parsed.optimizedAtsScore ?? 85)),
    language,
    targetRole: parsed.targetRole || null,

    contact: {
      fullName: parsed.contact.fullName,
      email: parsed.contact.email || null,
      phone: parsed.contact.phone || null,
      location: parsed.contact.location || null,
      linkedin: parsed.contact.linkedin || null,
      github: parsed.contact.github || null,
      website: parsed.contact.website || null,
    },

    summary: parsed.summary || '',

    experience: (parsed.experience || []).map((exp: Record<string, unknown>) => ({
      id: generateId(),
      title: exp.title as string || '',
      company: exp.company as string || '',
      location: (exp.location as string) || null,
      startDate: exp.startDate as string || '',
      endDate: (exp.endDate as string) || null,
      isCurrentRole: (exp.isCurrentRole as boolean) ?? !exp.endDate,
      bullets: (exp.bullets as string[]) || [],
      skillsUsed: (exp.skillsUsed as string[]) || [],
    })),

    education: (parsed.education || []).map((edu: Record<string, unknown>) => ({
      id: generateId(),
      degree: edu.degree as string || '',
      institution: edu.institution as string || '',
      location: (edu.location as string) || null,
      startDate: (edu.startDate as string) || null,
      endDate: (edu.endDate as string) || null,
      gpa: (edu.gpa as string) || null,
      achievements: (edu.achievements as string[]) || [],
    })),

    skills: normalizeSkills(parsed.skills || []),

    projects: (parsed.projects || []).map((proj: Record<string, unknown>) => ({
      id: generateId(),
      name: proj.name as string || '',
      description: proj.description as string || '',
      technologies: (proj.technologies as string[]) || [],
      url: (proj.url as string) || null,
      highlights: (proj.highlights as string[]) || [],
    })),

    certifications: (parsed.certifications || []).map((cert: Record<string, unknown>) => ({
      id: generateId(),
      name: cert.name as string || '',
      issuer: cert.issuer as string || '',
      date: (cert.date as string) || null,
      expiryDate: (cert.expiryDate as string) || null,
      credentialId: (cert.credentialId as string) || null,
    })),

    improvements: parsed.improvements || [],
    generatedAt: new Date().toISOString(),
  };

  // Ensure optimized score is higher than original (or equal if already high)
  if (optimizedCV.optimizedAtsScore < optimizedCV.originalAtsScore) {
    optimizedCV.optimizedAtsScore = Math.min(100, optimizedCV.originalAtsScore + 10);
  }

  return optimizedCV;
}

// Validate OptimizedCV structure
export function validateOptimizedCV(cv: unknown): cv is OptimizedCV {
  if (!cv || typeof cv !== 'object') return false;

  const obj = cv as Record<string, unknown>;

  return (
    typeof obj.originalAtsScore === 'number' &&
    typeof obj.optimizedAtsScore === 'number' &&
    typeof obj.language === 'string' &&
    obj.contact !== null &&
    typeof obj.contact === 'object' &&
    typeof (obj.contact as Record<string, unknown>).fullName === 'string' &&
    typeof obj.summary === 'string' &&
    Array.isArray(obj.experience) &&
    Array.isArray(obj.education) &&
    Array.isArray(obj.skills) &&
    Array.isArray(obj.improvements)
  );
}
