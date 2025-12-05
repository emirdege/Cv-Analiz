# Implementation Plan: PDF CV Upload & Analysis

**Branch**: `1-pdf-cv-upload` | **Date**: 2025-12-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/1-pdf-cv-upload/spec.md`

## Summary

PDF dosyası yükleme ve içinden metin çıkararak mevcut CV analiz sistemine entegre etme. Kullanıcılar CV'lerini PDF olarak yükleyebilecek, sistem metin içeriğini çıkaracak ve mevcut AI analiz akışı çalışacak.

## Technical Context

**Language/Version**: TypeScript 5.0, Node.js (Next.js 14.2.0)
**Primary Dependencies**: Next.js 14, React 18, Tailwind CSS 3.4, **pdf-parse** (yeni)
**Storage**: N/A (geçici işleme, kalıcı depolama yok)
**Testing**: Manual testing (mevcut projede test altyapısı yok)
**Target Platform**: Web browser (modern browsers with File API support)
**Project Type**: Web application (Next.js full-stack)
**Performance Goals**: PDF işleme <5 saniye (10MB'a kadar)
**Constraints**: Max 10MB dosya boyutu, sadece metin tabanlı PDF'ler
**Scale/Scope**: Tek kullanıcılı web uygulaması, düşük trafik

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

> Not: `memory/constitution.md` dosyası mevcut değil. Varsayılan kurallar uygulanır:
> - ✅ Minimal bağımlılık ekleme (sadece pdf-parse)
> - ✅ Mevcut kod yapısını koruma
> - ✅ Geriye dönük uyumluluk (metin yapıştırma hala çalışacak)
> - ✅ Tek sorumluluk prensibi (ayrı API endpoint)

## Project Structure

### Documentation (this feature)

```text
specs/1-pdf-cv-upload/
├── spec.md              # Feature specification
├── plan.md              # This file
├── research.md          # PDF library research (completed)
├── data-model.md        # Data entities
├── quickstart.md        # Development guide
├── contracts/           # API contracts
│   └── extract-pdf.yaml # OpenAPI spec for new endpoint
└── checklists/
    └── requirements.md  # Quality checklist
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── api/
│   │   ├── analyze-resume/
│   │   │   └── route.ts          # Existing - no changes
│   │   └── extract-pdf/
│   │       └── route.ts          # NEW - PDF text extraction endpoint
│   ├── page.tsx                  # UPDATE - Add PDF upload UI
│   ├── globals.css               # No changes
│   └── layout.tsx                # No changes
├── components/
│   └── PDFUpload.tsx             # NEW - PDF upload component
├── lib/
│   ├── openrouter.ts             # No changes
│   └── translations.ts           # UPDATE - Add new translations
└── types/
    └── index.ts                  # UPDATE - Add PDF-related types
```

**Structure Decision**: Mevcut Next.js App Router yapısı korunuyor. Yeni API endpoint ve component ekleniyor.

## Complexity Tracking

> No violations - feature aligns with existing architecture

| Aspect | Status | Notes |
|--------|--------|-------|
| New dependency | ✅ Justified | pdf-parse - tek bağımlılık, minimal |
| New API endpoint | ✅ Justified | Tek sorumluluk prensibi |
| UI changes | ✅ Justified | Mevcut tasarıma uyumlu |

## Implementation Phases

### Phase 1: Backend - PDF Extraction API

**Files to create/modify:**
1. `src/app/api/extract-pdf/route.ts` - Yeni endpoint
2. `src/types/index.ts` - Yeni tipler
3. `next.config.js` - pdf-parse için konfigürasyon

**Key decisions:**
- Server-side PDF processing (güvenlik ve tutarlılık)
- Ayrı endpoint (`/api/extract-pdf`) - mevcut analiz endpoint'i değişmez
- 10MB dosya limiti

### Phase 2: Frontend - PDF Upload Component

**Files to create/modify:**
1. `src/components/PDFUpload.tsx` - Yeni component
2. `src/app/page.tsx` - Tab/toggle UI entegrasyonu
3. `src/lib/translations.ts` - Yeni çeviriler

**Key decisions:**
- Native HTML5 File API (harici kütüphane yok)
- Drag & drop + file picker hybrid
- Tab-based input method switching

### Phase 3: Integration & Polish

**Tasks:**
1. End-to-end flow test
2. Error handling verification
3. Loading states
4. Edge cases (empty PDF, image-only PDF)

## Dependencies to Install

```bash
npm install pdf-parse
npm install -D @types/pdf-parse
```

## API Overview

### New Endpoint: POST /api/extract-pdf

**Request:**
- Content-Type: `multipart/form-data`
- Body: PDF file (max 10MB)

**Response:**
```json
{
  "success": true,
  "text": "Extracted CV text content...",
  "pages": 2,
  "info": {
    "title": "CV",
    "author": "John Doe"
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Hata mesajı"
}
```

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| pdf-parse Next.js uyumsuzluğu | Düşük | Yüksek | serverComponentsExternalPackages config |
| Şifreli PDF | Orta | Düşük | Açık hata mesajı |
| Görsel PDF (OCR gerekli) | Orta | Orta | Kullanıcıya uyarı mesajı |
| Büyük dosya timeout | Düşük | Orta | 10MB limit, timeout artırma |

## Next Steps

Bu plan onaylandıktan sonra:
1. `/speckit.tasks` komutu ile task listesi oluşturulacak
2. Her task sırayla implementasyona alınacak
3. Test ve doğrulama yapılacak
