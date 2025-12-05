# Tasks: PDF CV Upload & Analysis

**Input**: Design documents from `/specs/1-pdf-cv-upload/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Manual testing only (mevcut projede test altyapısı yok)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3, US4)
- Include exact file paths in descriptions

## Path Conventions

- **Project Type**: Next.js App Router (single project)
- **Source**: `src/` at repository root
- **Components**: `src/components/`
- **API Routes**: `src/app/api/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and dependency installation

- [ ] T001 Install pdf-parse and @types/pdf-parse dependencies via `npm install pdf-parse && npm install -D @types/pdf-parse`
- [ ] T002 Update Next.js config for pdf-parse compatibility in `next.config.js`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core types and translations that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T003 [P] Add PDF-related TypeScript types (ExtractPDFResponse, ExtractError, ErrorCode, UploadState, InputMethod) in `src/types/index.ts`
- [ ] T004 [P] Add PDF upload translations (TR/EN) for all new UI strings in `src/lib/translations.ts`

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - PDF File Upload (Priority: P1) 🎯 MVP

**Goal**: Kullanıcı PDF dosyasını seçebilir veya sürükleyip bırakabilir

**Independent Test**: Dosya seçildiğinde dosya adı ve boyutu görüntülenir, geçersiz dosyalar reddedilir

### Implementation for User Story 1

- [ ] T005 [US1] Create PDFUpload component with drag & drop zone in `src/components/PDFUpload.tsx`
- [ ] T006 [US1] Implement file validation (type check: PDF only, size check: max 10MB) in `src/components/PDFUpload.tsx`
- [ ] T007 [US1] Add visual feedback for drag state (border color change) in `src/components/PDFUpload.tsx`
- [ ] T008 [US1] Display selected file info (name, size) in `src/components/PDFUpload.tsx`
- [ ] T009 [US1] Add error state display for invalid files in `src/components/PDFUpload.tsx`

**Checkpoint**: User Story 1 complete - PDF file selection works independently

---

## Phase 4: User Story 2 - PDF Text Extraction (Priority: P1) 🎯 MVP

**Goal**: Yüklenen PDF'den metin çıkarılır ve textarea'da gösterilir

**Independent Test**: PDF yüklendiğinde içeriği metin olarak çıkarılır ve düzenlenebilir

**Dependency**: User Story 1 (dosya seçimi) must be complete

### Implementation for User Story 2

- [ ] T010 [US2] Create extract-pdf API route structure in `src/app/api/extract-pdf/route.ts`
- [ ] T011 [US2] Implement multipart/form-data file parsing in `src/app/api/extract-pdf/route.ts`
- [ ] T012 [US2] Integrate pdf-parse library for text extraction in `src/app/api/extract-pdf/route.ts`
- [ ] T013 [US2] Add error handling for encrypted/corrupted/empty PDFs in `src/app/api/extract-pdf/route.ts`
- [ ] T014 [US2] Return extracted text, page count, and metadata in API response
- [ ] T015 [US2] Add loading state during PDF processing in `src/components/PDFUpload.tsx`
- [ ] T016 [US2] Call extract-pdf API when file is selected and populate textarea with result

**Checkpoint**: User Story 2 complete - PDF text extraction works independently

---

## Phase 5: User Story 3 - Seamless Analysis Integration (Priority: P2)

**Goal**: PDF'den çıkarılan metin mevcut analiz akışıyla entegre olur

**Independent Test**: PDF yüklendikten sonra "Analiz Et" butonuna tıklandığında mevcut ATS analizi çalışır

**Dependency**: User Story 2 (metin çıkarma) must be complete

### Implementation for User Story 3

- [ ] T017 [US3] Connect extracted text to existing resumeText state in `src/app/page.tsx`
- [ ] T018 [US3] Ensure existing analyze button works with PDF-extracted text in `src/app/page.tsx`
- [ ] T019 [US3] Verify target role selection works with PDF flow in `src/app/page.tsx`
- [ ] T020 [US3] Handle edge case: user edits extracted text before analysis

**Checkpoint**: User Story 3 complete - Full PDF-to-analysis flow works

---

## Phase 6: User Story 4 - Input Method Toggle (Priority: P3)

**Goal**: Kullanıcı metin yapıştırma ve PDF yükleme arasında geçiş yapabilir

**Independent Test**: Tab/toggle ile giriş yöntemi değiştirilir, her iki yöntem de çalışır

**Dependency**: User Stories 1-3 complete

### Implementation for User Story 4

- [ ] T021 [US4] Add InputMethod state ('text' | 'pdf') in `src/app/page.tsx`
- [ ] T022 [US4] Create tab/toggle UI for switching input methods in `src/app/page.tsx`
- [ ] T023 [US4] Conditionally render textarea OR PDFUpload based on InputMethod in `src/app/page.tsx`
- [ ] T024 [US4] Preserve resumeText when switching between methods
- [ ] T025 [US4] Style tabs to match existing dark theme design in `src/app/page.tsx`

**Checkpoint**: User Story 4 complete - Both input methods available and switchable

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and edge case handling

- [ ] T026 Handle edge case: very large PDF (close to 10MB) performance
- [ ] T027 Handle edge case: multi-page PDF (ensure all pages extracted)
- [ ] T028 Handle edge case: PDF with no extractable text (image-only warning)
- [ ] T029 Verify all error messages display correctly in both languages (TR/EN)
- [ ] T030 Final UI polish: spacing, alignment, responsive design check
- [ ] T031 Run quickstart.md validation - test all scenarios manually

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup
    ↓
Phase 2: Foundational (T003, T004 can run in parallel)
    ↓
Phase 3: User Story 1 (PDF File Upload) ← MVP starts here
    ↓
Phase 4: User Story 2 (PDF Text Extraction) ← MVP completes here
    ↓
Phase 5: User Story 3 (Analysis Integration)
    ↓
Phase 6: User Story 4 (Input Method Toggle)
    ↓
Phase 7: Polish
```

### User Story Dependencies

| User Story | Depends On | Can Start After |
|------------|------------|-----------------|
| US1 (PDF Upload) | Foundational | Phase 2 complete |
| US2 (Text Extraction) | US1 | T005-T009 complete |
| US3 (Analysis Integration) | US2 | T010-T016 complete |
| US4 (Input Toggle) | US1, US2, US3 | T017-T020 complete |

### Within Each User Story

- Core functionality before edge cases
- Backend API before frontend integration
- State management before UI updates

### Parallel Opportunities

**Phase 2 (Foundational):**
```
T003 (types) ─┬─► Phase 3
T004 (translations) ─┘
```

**Within User Story 1:**
- T005, T006, T007, T008, T009 are sequential (same file)

**Within User Story 2:**
- T010-T014 (backend) can complete before T015-T016 (frontend integration)

---

## Parallel Example: Foundational Phase

```bash
# Launch foundational tasks in parallel:
Task: "Add PDF-related TypeScript types in src/types/index.ts"
Task: "Add PDF upload translations in src/lib/translations.ts"
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2)

1. ✅ Complete Phase 1: Setup (T001-T002)
2. ✅ Complete Phase 2: Foundational (T003-T004)
3. ✅ Complete Phase 3: User Story 1 - PDF Upload (T005-T009)
4. ✅ Complete Phase 4: User Story 2 - Text Extraction (T010-T016)
5. **STOP and VALIDATE**: Test PDF upload → text extraction flow
6. Deploy/demo if ready - **This is a working MVP!**

### Incremental Delivery

| Milestone | Stories Complete | User Value |
|-----------|------------------|------------|
| MVP | US1 + US2 | PDF yükleme ve metin çıkarma çalışır |
| v1.1 | + US3 | PDF'den tam analiz yapılabilir |
| v1.2 | + US4 | Metin/PDF arasında geçiş yapılabilir |
| v1.3 | + Polish | Tüm edge case'ler ve hata durumları |

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tasks** | 31 |
| **Setup Tasks** | 2 |
| **Foundational Tasks** | 2 |
| **US1 Tasks** | 5 |
| **US2 Tasks** | 7 |
| **US3 Tasks** | 4 |
| **US4 Tasks** | 5 |
| **Polish Tasks** | 6 |
| **MVP Scope** | T001-T016 (16 tasks) |
| **Parallel Opportunities** | Phase 2 (2 tasks), Backend/Frontend splits |

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- US1 + US2 = MVP (minimum viable product)
- Manual testing only - no automated test tasks included
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
