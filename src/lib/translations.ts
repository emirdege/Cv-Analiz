export type Language = 'tr' | 'en';

export const translations = {
  tr: {
    title: 'AI CV Analizi',
    subtitle: 'CV\'nizi AI ile analiz edin ve ATS uyumlu öneriler alın',
    yourResume: 'CV\'niz',
    targetRole: 'Hedef Pozisyon (Opsiyonel)',
    selectRole: 'Pozisyon seçin...',
    resumeText: 'CV Metni',
    resumePlaceholder: 'CV metninizi buraya yapıştırın...',
    analyzeButton: 'CV\'yi Analiz Et',
    analyzing: 'Analiz ediliyor...',
    results: 'Analiz Sonuçları',
    resultsPlaceholder: 'Analiz sonuçlarınız burada görünecek',
    atsScore: 'ATS Skoru',
    strengths: 'Güçlü Yönler',
    gaps: 'Eksikler / Geliştirilecek Alanlar',
    suggestedBullets: 'Önerilen Maddeler',
    copied: 'Kopyalandı!',
    copyToClipboard: 'Panoya kopyala',
    errorEmpty: 'Lütfen CV metninizi girin',
    // PDF Upload translations
    inputMethodText: 'Metin Yapıştır',
    inputMethodPdf: 'PDF Yükle',
    pdfUploadTitle: 'PDF Dosyası Yükle',
    pdfUploadDescription: 'CV\'nizi PDF olarak sürükleyin veya seçin',
    pdfDropHere: 'PDF dosyanızı buraya bırakın',
    pdfSelectFile: 'Dosya Seç',
    pdfOrDragDrop: 'veya sürükleyip bırakın',
    pdfMaxSize: 'Maksimum dosya boyutu: 10MB',
    pdfProcessing: 'PDF işleniyor...',
    pdfExtracted: 'Metin başarıyla çıkarıldı',
    pdfErrorInvalidType: 'Sadece PDF dosyaları kabul edilmektedir',
    pdfErrorTooLarge: 'Dosya boyutu 10MB\'dan küçük olmalıdır',
    pdfErrorEncrypted: 'Şifreli PDF dosyaları desteklenmemektedir',
    pdfErrorNoText: 'PDF\'de çıkarılabilir metin bulunamadı. Lütfen metin tabanlı bir PDF yükleyin.',
    pdfErrorCorrupted: 'PDF dosyası bozuk veya okunamıyor',
    pdfErrorGeneric: 'PDF işlenirken bir hata oluştu',
    pdfFileSelected: 'Seçilen dosya',
    pdfRemoveFile: 'Dosyayı kaldır',
    // CV Optimizer translations
    optimizeButton: 'CV\'yi Optimize Et',
    optimizing: 'Optimize ediliyor...',
    optimized: 'CV Optimize Edildi',
    downloadPdf: 'PDF İndir',
    downloadingPdf: 'PDF hazırlanıyor...',
    downloadError: 'PDF indirilemedi. Lütfen tekrar deneyin.',
    originalScore: 'Orijinal Skor',
    optimizedScore: 'Optimize Skor',
    improvements: 'Yapılan İyileştirmeler',
    noImprovements: 'CV zaten oldukça optimize durumda.',
    editContent: 'Düzenle',
    saveChanges: 'Kaydet',
    cancelEdit: 'İptal',
    section: {
      contact: 'İletişim',
      summary: 'Özet',
      experience: 'Deneyim',
      education: 'Eğitim',
      skills: 'Yetenekler',
      projects: 'Projeler',
      certifications: 'Sertifikalar',
    },
    skillLevel: {
      Beginner: 'Başlangıç',
      Intermediate: 'Orta',
      Advanced: 'İleri',
      Expert: 'Uzman',
    },
    present: 'Devam Ediyor',
    roles: {
      'Frontend Developer': 'Frontend Geliştirici',
      'Backend Developer': 'Backend Geliştirici',
      'Full Stack Developer': 'Full Stack Geliştirici',
      'QA Engineer': 'QA Mühendisi',
      'AI/ML Engineer': 'AI/ML Mühendisi',
      'DevOps Engineer': 'DevOps Mühendisi',
      'Data Scientist': 'Veri Bilimci',
      'Product Manager': 'Ürün Yöneticisi',
      'UI/UX Designer': 'UI/UX Tasarımcı',
      'Mobile Developer': 'Mobil Geliştirici',
    },
    systemPrompt: `Sen uzman bir ATS (Başvuru Takip Sistemi) analizcisi ve kariyer danışmanısın.
Görevin CV'leri analiz etmek ve uygulanabilir geri bildirim sağlamak.

SADECE geçerli JSON formatında yanıt vermelisin, başka metin OLMAMALI:
{
  "ats_score": <0-100 arası sayı>,
  "strengths": ["güçlü yön 1", "güçlü yön 2", ...],
  "gaps": ["eksik 1", "eksik 2", ...],
  "suggested_bullets": ["önerilen madde 1", "önerilen madde 2", ...]
}

Puanlama kriterleri:
- 90-100: Mükemmel, ATS için çok iyi optimize edilmiş
- 70-89: İyi, küçük iyileştirmeler gerekli
- 50-69: Ortalama, birkaç iyileştirme önerilir
- 30-49: Ortalamanın altında, önemli eksikler var
- 0-29: Zayıf, büyük revizyonlar gerekli

Güçlü yönler için: CV'deki 3-5 güçlü noktayı listele
Eksikler için: 3-5 eksik beceri veya geliştirilecek alanı listele
Önerilen maddeler için: Adayın eklemesi gereken 3-5 spesifik madde öner

TÜM YANITLAR TÜRKÇE OLMALI.`,
  },
  en: {
    title: 'AI Resume Analyzer',
    subtitle: 'Analyze your resume with AI and get ATS-optimized suggestions',
    yourResume: 'Your Resume',
    targetRole: 'Target Role (Optional)',
    selectRole: 'Select a role...',
    resumeText: 'Resume Text',
    resumePlaceholder: 'Paste your resume text here...',
    analyzeButton: 'Analyze Resume',
    analyzing: 'Analyzing...',
    results: 'Analysis Results',
    resultsPlaceholder: 'Your analysis results will appear here',
    atsScore: 'ATS Score',
    strengths: 'Strengths',
    gaps: 'Gaps / Missing Skills',
    suggestedBullets: 'Suggested Bullet Points',
    copied: 'Copied!',
    copyToClipboard: 'Copy to clipboard',
    errorEmpty: 'Please enter your resume text',
    // PDF Upload translations
    inputMethodText: 'Paste Text',
    inputMethodPdf: 'Upload PDF',
    pdfUploadTitle: 'Upload PDF File',
    pdfUploadDescription: 'Drag and drop your CV or select a file',
    pdfDropHere: 'Drop your PDF file here',
    pdfSelectFile: 'Select File',
    pdfOrDragDrop: 'or drag and drop',
    pdfMaxSize: 'Maximum file size: 10MB',
    pdfProcessing: 'Processing PDF...',
    pdfExtracted: 'Text extracted successfully',
    pdfErrorInvalidType: 'Only PDF files are accepted',
    pdfErrorTooLarge: 'File size must be less than 10MB',
    pdfErrorEncrypted: 'Encrypted PDF files are not supported',
    pdfErrorNoText: 'No extractable text found in PDF. Please upload a text-based PDF.',
    pdfErrorCorrupted: 'PDF file is corrupted or unreadable',
    pdfErrorGeneric: 'An error occurred while processing the PDF',
    pdfFileSelected: 'Selected file',
    pdfRemoveFile: 'Remove file',
    // CV Optimizer translations
    optimizeButton: 'Optimize CV',
    optimizing: 'Optimizing...',
    optimized: 'CV Optimized',
    downloadPdf: 'Download PDF',
    downloadingPdf: 'Preparing PDF...',
    downloadError: 'Failed to download PDF. Please try again.',
    originalScore: 'Original Score',
    optimizedScore: 'Optimized Score',
    improvements: 'Improvements Made',
    noImprovements: 'Your CV is already well optimized.',
    editContent: 'Edit',
    saveChanges: 'Save',
    cancelEdit: 'Cancel',
    section: {
      contact: 'Contact',
      summary: 'Summary',
      experience: 'Experience',
      education: 'Education',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
    },
    skillLevel: {
      Beginner: 'Beginner',
      Intermediate: 'Intermediate',
      Advanced: 'Advanced',
      Expert: 'Expert',
    },
    present: 'Present',
    roles: {
      'Frontend Developer': 'Frontend Developer',
      'Backend Developer': 'Backend Developer',
      'Full Stack Developer': 'Full Stack Developer',
      'QA Engineer': 'QA Engineer',
      'AI/ML Engineer': 'AI/ML Engineer',
      'DevOps Engineer': 'DevOps Engineer',
      'Data Scientist': 'Data Scientist',
      'Product Manager': 'Product Manager',
      'UI/UX Designer': 'UI/UX Designer',
      'Mobile Developer': 'Mobile Developer',
    },
    systemPrompt: `You are an expert ATS (Applicant Tracking System) analyzer and career advisor.
Your task is to analyze resumes and provide actionable feedback.

You MUST respond with ONLY valid JSON in this exact format, no other text:
{
  "ats_score": <number between 0-100>,
  "strengths": ["strength1", "strength2", ...],
  "gaps": ["gap1", "gap2", ...],
  "suggested_bullets": ["bullet1", "bullet2", ...]
}

Guidelines for scoring:
- 90-100: Excellent, highly optimized for ATS
- 70-89: Good, minor improvements needed
- 50-69: Average, several improvements recommended
- 30-49: Below average, significant gaps
- 0-29: Poor, major revisions needed

For strengths: List 3-5 strong points in the resume
For gaps: List 3-5 missing skills or areas for improvement
For suggested_bullets: Provide 3-5 specific bullet points the candidate should add

ALL RESPONSES MUST BE IN ENGLISH.`,
  },
} as const;
