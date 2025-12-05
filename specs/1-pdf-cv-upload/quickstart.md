# Quickstart: PDF CV Upload & Analysis

**Branch**: `1-pdf-cv-upload`
**Date**: 2025-12-05

## Prerequisites

- Node.js 18+ yüklü
- Mevcut proje çalışır durumda (`npm run dev`)
- OpenRouter API key `.env` dosyasında tanımlı

## Setup Steps

### 1. Bağımlılıkları Yükle

```bash
npm install pdf-parse
npm install -D @types/pdf-parse
```

### 2. Next.js Konfigürasyonunu Güncelle

`next.config.js` dosyasını düzenle:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverComponentsExternalPackages: ["pdf-parse"],
  },
};

module.exports = nextConfig;
```

### 3. Geliştirme Sunucusunu Başlat

```bash
npm run dev
```

## Implementation Order

Aşağıdaki sırayla implement et:

### Phase 1: Backend (API)

1. **Types** (`src/types/index.ts`)
   - `ExtractPDFResponse` interface
   - `ExtractPDFError` interface
   - `ErrorCode` type

2. **API Endpoint** (`src/app/api/extract-pdf/route.ts`)
   - File upload handling
   - pdf-parse entegrasyonu
   - Error handling

### Phase 2: Frontend (UI)

3. **Translations** (`src/lib/translations.ts`)
   - PDF upload ile ilgili çeviriler

4. **PDFUpload Component** (`src/components/PDFUpload.tsx`)
   - Drag & drop zone
   - File picker
   - Status gösterimi

5. **Page Integration** (`src/app/page.tsx`)
   - Input method tabs (Text / PDF)
   - PDFUpload component entegrasyonu

## Testing the Feature

### Manuel Test Senaryoları

1. **Happy Path**
   ```
   1. PDF Yükle sekmesine tıkla
   2. Geçerli bir CV PDF'i seç veya sürükle-bırak
   3. Dosya adının görüntülendiğini doğrula
   4. "Analiz Et" butonuna tıkla
   5. Metin textarea'ya yüklendiğini doğrula
   6. Analiz sonuçlarının gösterildiğini doğrula
   ```

2. **Error Cases**
   ```
   - PDF olmayan dosya yükle → Hata mesajı
   - 10MB'dan büyük PDF yükle → Hata mesajı
   - Boş/görsel PDF yükle → "Metin bulunamadı" uyarısı
   ```

3. **Input Method Toggle**
   ```
   1. Metin Yapıştır sekmesinde metin gir
   2. PDF Yükle sekmesine geç
   3. PDF yükle
   4. Metin Yapıştır sekmesine geri dön
   5. Her iki yöntemin de çalıştığını doğrula
   ```

## Sample Test Files

Test için örnek PDF dosyaları:

1. **Geçerli CV PDF**: Normal metin içeren 1-2 sayfa CV
2. **Çok sayfalı PDF**: 5+ sayfa CV
3. **Taranmış PDF**: OCR gerektiren görsel PDF (hata beklenir)
4. **Büyük PDF**: 10MB'dan büyük dosya (hata beklenir)

## File Structure After Implementation

```
src/
├── app/
│   ├── api/
│   │   ├── analyze-resume/
│   │   │   └── route.ts        # Mevcut (değişmez)
│   │   └── extract-pdf/
│   │       └── route.ts        # YENİ
│   └── page.tsx                # GÜNCELLENDİ
├── components/
│   └── PDFUpload.tsx           # YENİ
├── lib/
│   ├── openrouter.ts           # Mevcut (değişmez)
│   └── translations.ts         # GÜNCELLENDİ
└── types/
    └── index.ts                # GÜNCELLENDİ
```

## Common Issues & Solutions

### pdf-parse "Cannot find module" hatası

**Çözüm**: `next.config.js`'de `serverComponentsExternalPackages` eklendiğinden emin ol.

### "Body exceeded 1mb limit" hatası

**Çözüm**: API route'ta body parser config ekle:
```typescript
export const config = {
  api: {
    bodyParser: {
      sizeLimit: '10mb',
    },
  },
};
```

### TypeScript "Could not find declaration file" uyarısı

**Çözüm**: `@types/pdf-parse` paketinin yüklü olduğundan emin ol.

## API Quick Reference

### POST /api/extract-pdf

**Request:**
```bash
curl -X POST http://localhost:3000/api/extract-pdf \
  -F "file=@cv.pdf"
```

**Success Response:**
```json
{
  "success": true,
  "text": "CV içeriği...",
  "pages": 2
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Hata mesajı",
  "code": "ERROR_CODE"
}
```
