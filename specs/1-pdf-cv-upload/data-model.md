# Data Model: PDF CV Upload & Analysis

**Branch**: `1-pdf-cv-upload`
**Date**: 2025-12-05

## Overview

Bu özellik için kalıcı veri depolama gerekmez. Tüm veri işleme geçicidir (in-memory). Aşağıdaki modeller frontend ve backend arasındaki veri akışını tanımlar.

## Entities

### 1. PDFFile (Frontend State)

Kullanıcının yüklediği PDF dosyasının temsili.

```typescript
interface PDFFile {
  file: File;              // Native File object
  name: string;            // Dosya adı (örn: "cv.pdf")
  size: number;            // Dosya boyutu (bytes)
  type: string;            // MIME type ("application/pdf")
}
```

**Validation Rules:**
- `type` must be `"application/pdf"`
- `size` must be ≤ 10MB (10,485,760 bytes)
- `name` must end with `.pdf` (case-insensitive)

---

### 2. ExtractedText (API Response)

PDF'den çıkarılan metin verisi.

```typescript
interface ExtractedText {
  success: boolean;        // İşlem başarılı mı
  text: string;            // Çıkarılan metin içeriği
  pages: number;           // Toplam sayfa sayısı
  info?: PDFInfo;          // Opsiyonel metadata
}

interface PDFInfo {
  title?: string;          // PDF başlığı
  author?: string;         // Yazar
  subject?: string;        // Konu
  creator?: string;        // Oluşturan uygulama
}
```

**Validation Rules:**
- `text` minimum 50 karakter olmalı (geçerli CV için)
- `pages` ≥ 1

---

### 3. ExtractError (API Error Response)

PDF işleme hatası.

```typescript
interface ExtractError {
  success: false;
  error: string;           // Kullanıcı dostu hata mesajı
  code?: ErrorCode;        // Opsiyonel hata kodu
}

type ErrorCode =
  | 'INVALID_FILE_TYPE'    // PDF değil
  | 'FILE_TOO_LARGE'       // >10MB
  | 'ENCRYPTED_PDF'        // Şifreli PDF
  | 'NO_TEXT_CONTENT'      // Metin içeriği yok (görsel PDF)
  | 'CORRUPTED_FILE'       // Bozuk dosya
  | 'PROCESSING_ERROR';    // Genel işleme hatası
```

---

### 4. UploadState (Frontend State)

Yükleme ve işleme durumu.

```typescript
interface UploadState {
  status: UploadStatus;
  file: PDFFile | null;
  extractedText: string | null;
  error: string | null;
  progress: number;        // 0-100 (opsiyonel, basit için kullanılmayabilir)
}

type UploadStatus =
  | 'idle'                 // Başlangıç durumu
  | 'selected'             // Dosya seçildi, henüz yüklenmedi
  | 'uploading'            // Sunucuya gönderiliyor
  | 'processing'           // PDF işleniyor
  | 'success'              // Metin başarıyla çıkarıldı
  | 'error';               // Hata oluştu
```

**State Transitions:**
```
idle → selected (dosya seçildiğinde)
selected → uploading (analiz butonuna tıklandığında)
uploading → processing (sunucu dosyayı aldığında)
processing → success (metin çıkarıldığında)
processing → error (hata oluştuğunda)
error → idle (yeni dosya seçildiğinde)
success → idle (yeni dosya seçildiğinde)
```

---

### 5. InputMethod (Frontend State)

Giriş yöntemi seçimi.

```typescript
type InputMethod = 'text' | 'pdf';
```

---

## Existing Types (to be extended)

### AnalyzeResumeRequest (existing)

```typescript
interface AnalyzeResumeRequest {
  resumeText: string;      // PDF'den çıkarılan veya yapıştırılan metin
  targetRole?: string;
  language: 'tr' | 'en';
}
```

> Not: Bu tip değişmez. PDF'den çıkarılan metin `resumeText` alanına atanır.

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐                                               │
│  │  User drops  │                                               │
│  │   PDF file   │                                               │
│  └──────┬───────┘                                               │
│         │                                                        │
│         ▼                                                        │
│  ┌──────────────┐     validate     ┌──────────────┐            │
│  │   PDFFile    │ ───────────────► │ UploadState  │            │
│  │  (selected)  │   type & size    │  (selected)  │            │
│  └──────┬───────┘                  └──────────────┘            │
│         │                                                        │
│         │ POST /api/extract-pdf                                 │
│         ▼                                                        │
├─────────────────────────────────────────────────────────────────┤
│                         BACKEND                                  │
├─────────────────────────────────────────────────────────────────┤
│         │                                                        │
│         ▼                                                        │
│  ┌──────────────┐                                               │
│  │  pdf-parse   │                                               │
│  │   library    │                                               │
│  └──────┬───────┘                                               │
│         │                                                        │
│         ▼                                                        │
│  ┌──────────────┐                                               │
│  │ ExtractedText│ ◄──── success                                 │
│  │     or       │                                               │
│  │ ExtractError │ ◄──── failure                                 │
│  └──────┬───────┘                                               │
│         │                                                        │
├─────────────────────────────────────────────────────────────────┤
│                         FRONTEND                                 │
├─────────────────────────────────────────────────────────────────┤
│         │                                                        │
│         ▼                                                        │
│  ┌──────────────┐                                               │
│  │  textarea    │ ◄──── text populated                          │
│  │ (resumeText) │                                               │
│  └──────┬───────┘                                               │
│         │                                                        │
│         │ POST /api/analyze-resume (existing flow)              │
│         ▼                                                        │
│  ┌──────────────┐                                               │
│  │   Analysis   │                                               │
│  │   Results    │                                               │
│  └──────────────┘                                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Relationships

```
PDFFile ──── 1:1 ────► ExtractedText (başarılı işleme)
PDFFile ──── 1:1 ────► ExtractError (başarısız işleme)
ExtractedText.text ──► AnalyzeResumeRequest.resumeText
```

## Storage

| Entity | Storage | Lifetime |
|--------|---------|----------|
| PDFFile | Browser memory | Until page refresh |
| ExtractedText | React state | Until page refresh |
| UploadState | React state | Until page refresh |
| PDF binary | Server memory | Request duration only |

> **Not:** Hiçbir veri kalıcı olarak depolanmaz. Tüm işleme geçicidir.
