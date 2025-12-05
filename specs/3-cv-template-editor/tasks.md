# Tasks: CV Template Editor

## Overview

| Metric | Value |
|--------|-------|
| Total Tasks | 47 |
| User Stories | 5 |
| Phases | 8 |
| Parallel Opportunities | 18 |

## Dependencies

```
Phase 1 (Setup) ──┬──> Phase 2 (US1: Templates)
                  │
                  └──> All other phases require Phase 1

Phase 2 (US1) ────┬──> Phase 3 (US2: Photo)
                  ├──> Phase 4 (US3: Editing)
                  └──> Phase 5 (US4: Sections)

Phase 3, 4, 5 ────┬──> Phase 6 (Undo/Redo)
                  └──> Phase 7 (US5: PDF)

Phase 6, 7 ───────┬──> Phase 8 (Polish)
```

## MVP Scope

**Recommended MVP:** Phase 1 + Phase 2 (US1: Templates)
- Users can select from 4 templates
- Live preview with optimized CV data
- Basic PDF download with selected template

---

## Phase 1: Setup

**Goal:** Install dependencies and create foundational types/hooks

- [ ] T001 Install @dnd-kit/core, @dnd-kit/sortable, @dnd-kit/utilities, react-image-crop in package.json
- [ ] T002 Create editor type definitions in src/types/cv-editor.ts
- [ ] T003 Create EditorContext with provider in src/contexts/EditorContext.tsx
- [ ] T004 Create useEditorState reducer hook in src/hooks/useEditorState.ts
- [ ] T005 Create useLocalStorage persistence hook in src/hooks/useLocalStorage.ts

**Verification:** `npm run build` passes with no type errors

---

## Phase 2: US1 - Template Selection & Preview

**Goal:** Users can select from 4 professional templates and see live preview

**Independent Test Criteria:**
- [ ] 4 template thumbnails visible in grid
- [ ] Clicking template shows full preview
- [ ] Preview populated with CV data
- [ ] Template switch is instant (<1s)

### Tasks

- [ ] T006 [P] [US1] Create template type definitions and registry in src/lib/templates/index.ts
- [ ] T007 [P] [US1] Create Professional template component in src/lib/templates/professional.tsx
- [ ] T008 [P] [US1] Create Modern template component in src/lib/templates/modern.tsx
- [ ] T009 [P] [US1] Create Minimal template component in src/lib/templates/minimal.tsx
- [ ] T010 [P] [US1] Create Creative template component in src/lib/templates/creative.tsx
- [ ] T011 [US1] Create TemplateSelector grid component in src/components/cv-editor/TemplateSelector.tsx
- [ ] T012 [US1] Create TemplatePreview wrapper component in src/components/cv-editor/TemplatePreview.tsx
- [ ] T013 [P] [US1] Add template thumbnail images to public/templates/ directory

---

## Phase 3: US2 - Photo Upload

**Goal:** Users can upload and crop their profile photo

**Independent Test Criteria:**
- [ ] Photo upload button visible
- [ ] JPG/PNG/WEBP accepted, others rejected
- [ ] Crop modal appears after upload
- [ ] Cropped photo appears in template
- [ ] Photo can be removed

### Tasks

- [ ] T014 [US2] Create PhotoUploader component with drag-drop in src/components/cv-editor/PhotoUploader.tsx
- [ ] T015 [US2] Create PhotoCropModal with react-image-crop in src/components/cv-editor/PhotoCropModal.tsx
- [ ] T016 [US2] Integrate photo display into all template components in src/lib/templates/*.tsx
- [ ] T017 [US2] Add photo removal functionality in src/components/cv-editor/PhotoUploader.tsx

---

## Phase 4: US3 - Inline Editing

**Goal:** Users can click any text field to edit it directly

**Independent Test Criteria:**
- [ ] Clicking name field enables editing
- [ ] Edited text saves on blur/Enter
- [ ] All text fields are editable
- [ ] Changes reflect in preview immediately

### Tasks

- [ ] T018 [P] [US3] Create EditableField component for single-line text in src/components/cv-editor/EditableField.tsx
- [ ] T019 [P] [US3] Create EditableTextArea component for multi-line text in src/components/cv-editor/EditableTextArea.tsx
- [ ] T020 [US3] Implement contact info editing in src/components/cv-editor/TemplatePreview.tsx
- [ ] T021 [US3] Implement summary section editing in src/components/cv-editor/TemplatePreview.tsx
- [ ] T022 [US3] Implement experience entries editing in src/components/cv-editor/TemplatePreview.tsx
- [ ] T023 [US3] Implement skills editing with level adjustment in src/components/cv-editor/TemplatePreview.tsx
- [ ] T024 [US3] Implement education entries editing in src/components/cv-editor/TemplatePreview.tsx

---

## Phase 5: US4 - Section Management

**Goal:** Users can reorder, hide, and add items to CV sections

**Independent Test Criteria:**
- [ ] Sections can be dragged to reorder
- [ ] Section order persists in preview
- [ ] Sections can be hidden/shown
- [ ] New items can be added to sections
- [ ] Items can be deleted

### Tasks

- [ ] T025 [US4] Create SectionManager container with DndContext in src/components/cv-editor/SectionManager.tsx
- [ ] T026 [US4] Create SectionItem draggable component in src/components/cv-editor/SectionItem.tsx
- [ ] T027 [US4] Implement drag & drop sorting with @dnd-kit/sortable in src/components/cv-editor/SectionManager.tsx
- [ ] T028 [US4] Implement section visibility toggle in src/components/cv-editor/SectionManager.tsx
- [ ] T029 [US4] Implement add new item functionality in src/components/cv-editor/SectionItem.tsx
- [ ] T030 [US4] Implement delete item with confirmation in src/components/cv-editor/SectionItem.tsx

---

## Phase 6: Undo/Redo & Toolbar

**Goal:** Users can undo/redo changes and access editor controls

**Independent Test Criteria:**
- [ ] Undo button reverts last change
- [ ] Redo button restores undone change
- [ ] Ctrl+Z/Cmd+Z triggers undo
- [ ] Ctrl+Shift+Z triggers redo

### Tasks

- [ ] T031 Create useUndoRedo hook with action history in src/hooks/useUndoRedo.ts
- [ ] T032 Create EditorToolbar with undo/redo/download buttons in src/components/cv-editor/EditorToolbar.tsx
- [ ] T033 Integrate undo functionality into EditorContext in src/contexts/EditorContext.tsx
- [ ] T034 Integrate redo functionality into EditorContext in src/contexts/EditorContext.tsx
- [ ] T035 Add keyboard shortcuts (Ctrl+Z, Ctrl+Shift+Z) in src/components/cv-editor/CVEditor.tsx

---

## Phase 7: US5 - PDF Generation

**Goal:** Users can download CV as PDF with selected template

**Independent Test Criteria:**
- [ ] Download button triggers PDF generation
- [ ] PDF uses selected template design
- [ ] Photo appears correctly in PDF
- [ ] All edits reflected in PDF
- [ ] PDF downloads with correct filename

### Tasks

- [ ] T036 [US5] Create generate-pdf-v2 API route in src/app/api/generate-pdf-v2/route.ts
- [ ] T037 [US5] Update pdf-generator to support multiple templates in src/lib/pdf-generator.ts
- [ ] T038 [US5] Add toHTML() export method to all template components in src/lib/templates/*.tsx
- [ ] T039 [US5] Implement photo embedding in PDF generation in src/lib/pdf-generator.ts
- [ ] T040 [US5] Manual testing of all 4 templates PDF output

---

## Phase 8: Integration & Polish

**Goal:** Connect editor to main flow, add polish

### Tasks

- [ ] T041 Create main CVEditor container component in src/components/cv-editor/CVEditor.tsx
- [ ] T042 Update page.tsx to show CVEditor after optimization in src/app/page.tsx
- [ ] T043 Add loading states and skeletons in src/components/cv-editor/CVEditor.tsx
- [ ] T044 Add error handling and error boundaries in src/components/cv-editor/CVEditor.tsx
- [ ] T045 Add TR/EN translations for editor UI in src/lib/translations.ts
- [ ] T046 Ensure mobile responsiveness for all editor components
- [ ] T047 Final end-to-end testing: optimize → edit → download flow

---

## Parallel Execution Guide

### Phase 2 Parallel Tasks (T006-T010, T013)
```
┌─ T006 (template registry)
├─ T007 (professional template)
├─ T008 (modern template)
├─ T009 (minimal template)
├─ T010 (creative template)
└─ T013 (thumbnails)
    ↓ (all complete)
T011 (TemplateSelector) → T012 (TemplatePreview)
```

### Phase 4 Parallel Tasks (T018-T019)
```
┌─ T018 (EditableField)
└─ T019 (EditableTextArea)
    ↓ (both complete)
T020 → T021 → T022 → T023 → T024 (sequential integration)
```

---

## Task Summary by User Story

| User Story | Tasks | Priority |
|------------|-------|----------|
| US1: Template Selection | T006-T013 (8 tasks) | P1 |
| US2: Photo Upload | T014-T017 (4 tasks) | P1 |
| US3: Inline Editing | T018-T024 (7 tasks) | P1 |
| US4: Section Management | T025-T030 (6 tasks) | P2 |
| US5: PDF Generation | T036-T040 (5 tasks) | P1 |
| Setup | T001-T005 (5 tasks) | - |
| Undo/Redo | T031-T035 (5 tasks) | - |
| Polish | T041-T047 (7 tasks) | - |

---

## Implementation Strategy

1. **MVP First:** Complete Phase 1 + Phase 2 for basic template selection
2. **Incremental Delivery:** Each phase adds independently testable functionality
3. **Parallel Work:** Multiple templates can be developed simultaneously
4. **Risk Mitigation:** Photo and drag-drop features isolated for easier debugging
