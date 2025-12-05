# Research: PDF CV Upload & Analysis

**Branch**: `1-pdf-cv-upload`
**Date**: 2025-12-05
**Status**: Complete

## Research Task 1: PDF Text Extraction Library Selection

### Context
Next.js 14 App Router kullanılan projede PDF dosyalarından metin çıkarmak için en uygun kütüphane seçimi yapılmalı.

### Alternatives Evaluated

| Kütüphane | Avantajlar | Dezavantajlar | Next.js Uyumu |
|-----------|------------|---------------|---------------|
| **pdf-parse** | Hafif, basit API, popüler | Bakım altında değil, App Router sorunları | `serverComponentsExternalPackages` gerekli |
| **pdfjs-dist** | Mozilla destekli, kapsamlı, güvenilir | Öğrenme eğrisi yüksek, worker kurulumu gerekli | Worker dosyası public'e kopyalanmalı |
| **unpdf** | Modern, TypeScript-first, serverless uyumlu | Nispeten yeni | Mükemmel - ESM modül desteği |
| **pdf.js-extract** | Koordinat bilgisi verir | OCR yok, ekstra özellikler | İyi |

### Decision: **pdf-parse**

**Rationale:**
1. **Basitlik**: Sadece metin çıkarma ihtiyacımız var, koordinat veya rendering gerekmez
2. **Popülerlik**: Haftalık 1M+ indirme, geniş topluluk desteği
3. **Hafif**: Minimal bağımlılık, hızlı yükleme
4. **Kolay entegrasyon**: Mevcut API route yapısına kolayca eklenebilir
5. **Yeterli özellik seti**: Metin çıkarma, metadata, sayfa bilgisi

**Next.js Configuration:**
```javascript
// next.config.js
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["pdf-parse"],
  },
};
```

**Alternatives Rejected:**
- `pdfjs-dist`: Bu proje için fazla kapsamlı, worker kurulumu gereksiz karmaşıklık ekler
- `unpdf`: Daha yeni olduğu için topluluk desteği sınırlı, ancak gelecekte düşünülebilir

---

## Research Task 2: File Upload UI Pattern

### Context
Modern web uygulamalarında dosya yükleme için en iyi UX pratikleri.

### Best Practices Identified

1. **Drag & Drop Zone**: Kullanıcıların dosyayı sürükleyip bırakabilmesi
2. **Click to Upload**: Klasik dosya seçici alternatifi
3. **Visual Feedback**: Drag durumunda görsel değişiklik
4. **Progress Indicator**: Yükleme/işleme durumu gösterimi
5. **File Preview**: Yüklenen dosya adı ve boyutu gösterimi
6. **Error States**: Geçersiz dosya türü veya boyut için net mesajlar

### Decision: Native HTML5 + React State

**Rationale:**
- Harici kütüphane gerekmez (react-dropzone vb.)
- Tailwind CSS ile kolay styling
- Mevcut proje yapısıyla uyumlu
- Bundle boyutunu artırmaz

**Implementation Pattern:**
```tsx
// Drag & Drop + File Input hybrid approach
<div
  onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
  onDragLeave={() => setIsDragging(false)}
  onDrop={(e) => handleFileDrop(e)}
  className={isDragging ? 'border-blue-500' : 'border-slate-600'}
>
  <input type="file" accept=".pdf" onChange={handleFileSelect} />
</div>
```

---

## Research Task 3: File Size & Security Considerations

### Context
PDF dosya yükleme için güvenlik ve performans limitleri.

### Findings

1. **Next.js Body Size Limit**: Default 1MB, artırılabilir
2. **Vercel Limit**: Serverless function payload 4.5MB
3. **Typical CV Size**: 100KB - 2MB
4. **Industry Standard**: 10MB genellikle yeterli

### Decision: 10MB Limit

**Configuration:**
```javascript
// In API route
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};
```

**Client-side validation:**
```typescript
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
if (file.size > MAX_FILE_SIZE) {
  setError('Dosya boyutu 10MB\'dan küçük olmalıdır');
  return;
}
```

---

## Research Task 4: Client vs Server PDF Processing

### Context
PDF metin çıkarma işleminin nerede yapılacağı.

### Options

| Approach | Avantajlar | Dezavantajlar |
|----------|------------|---------------|
| **Client-side** | Sunucu yükü yok | Bundle boyutu artar, yavaş cihazlarda sorun |
| **Server-side** | Güvenli, tutarlı performans | Sunucu kaynağı kullanır |

### Decision: Server-side Processing

**Rationale:**
1. **Güvenlik**: PDF içeriği sunucuda işlenir
2. **Tutarlılık**: Farklı cihazlarda aynı sonuç
3. **Bundle Size**: Client bundle küçük kalır
4. **Mevcut Yapı**: Analiz zaten server-side, doğal uzantı

**Implementation:**
- Yeni API endpoint: `/api/extract-pdf`
- Mevcut `/api/analyze-resume` değiştirilmez
- Frontend önce PDF'i extract eder, sonra analiz eder

---

## Summary

| Karar | Seçim | Gerekçe |
|-------|-------|---------|
| PDF Library | pdf-parse | Basit, hafif, yeterli |
| UI Pattern | Native HTML5 | Bundle küçük, yeterli özellik |
| File Size | 10MB | CV'ler için yeterli |
| Processing | Server-side | Güvenli, tutarlı |

## Sources

- [7 PDF Parsing Libraries for Node.js](https://strapi.io/blog/7-best-javascript-pdf-parsing-libraries-nodejs-2025)
- [pdf-parse npm](https://www.npmjs.com/package/pdf-parse)
- [unpdf GitHub](https://github.com/unjs/unpdf)
- [Next.js App Router with pdf-parse](https://stackoverflow.com/questions/76424198/why-do-pdf-parsing-libraries-pdf2json-and-pdf-parse-seem-to-not-work-with-next-j)
