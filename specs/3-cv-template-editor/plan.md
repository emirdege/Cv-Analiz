# Implementation Plan: CV Template Editor

## Technical Context

| Aspect | Details |
|--------|---------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5.0 |
| Styling | Tailwind CSS |
| State | React Context + useReducer |
| Drag & Drop | @dnd-kit/core, @dnd-kit/sortable |
| Image Crop | react-image-crop |
| PDF | Puppeteer (existing) |
| Storage | localStorage |

## Dependencies

### New Packages
```json
{
  "@dnd-kit/core": "^6.1.0",
  "@dnd-kit/sortable": "^8.0.0",
  "@dnd-kit/utilities": "^3.2.2",
  "react-image-crop": "^11.0.5"
}
```

### Existing (No Changes)
- puppeteer
- @sparticuz/chromium-min
- tailwindcss

## Architecture Overview

```
src/
├── components/
│   └── cv-editor/
│       ├── CVEditor.tsx           # Main editor container
│       ├── TemplateSelector.tsx   # Template grid with thumbnails
│       ├── TemplatePreview.tsx    # Live CV preview
│       ├── PhotoUploader.tsx      # Photo upload + crop
│       ├── EditableField.tsx      # Inline editable text
│       ├── SectionManager.tsx     # Drag & drop sections
│       ├── SectionItem.tsx        # Individual draggable section
│       └── EditorToolbar.tsx      # Undo/Redo/Download buttons
├── contexts/
│   └── EditorContext.tsx          # Editor state management
├── hooks/
│   ├── useEditorState.ts          # Editor reducer hook
│   ├── useLocalStorage.ts         # Persistence hook
│   └── useUndoRedo.ts             # History management
├── lib/
│   └── templates/
│       ├── index.ts               # Template registry
│       ├── professional.tsx       # Professional template
│       ├── modern.tsx             # Modern template
│       ├── minimal.tsx            # Minimal template
│       └── creative.tsx           # Creative template
├── types/
│   └── cv-editor.ts               # Editor types
└── app/
    └── api/
        └── generate-pdf-v2/
            └── route.ts           # Enhanced PDF API
```

## Implementation Phases

### Phase 1: Foundation (US1 partial)
**Goal:** Basic editor structure and template system

| Task | Description | Files |
|------|-------------|-------|
| T001 | Install dependencies | package.json |
| T002 | Create editor types | types/cv-editor.ts |
| T003 | Create EditorContext | contexts/EditorContext.tsx |
| T004 | Create useEditorState hook | hooks/useEditorState.ts |
| T005 | Create useLocalStorage hook | hooks/useLocalStorage.ts |

### Phase 2: Templates (US1)
**Goal:** Template selection and live preview

| Task | Description | Files |
|------|-------------|-------|
| T006 | Create template registry | lib/templates/index.ts |
| T007 | Create Professional template | lib/templates/professional.tsx |
| T008 | Create Modern template | lib/templates/modern.tsx |
| T009 | Create Minimal template | lib/templates/minimal.tsx |
| T010 | Create Creative template | lib/templates/creative.tsx |
| T011 | Create TemplateSelector | components/cv-editor/TemplateSelector.tsx |
| T012 | Create TemplatePreview | components/cv-editor/TemplatePreview.tsx |
| T013 | Add template thumbnails | public/templates/*.png |

### Phase 3: Photo Upload (US2)
**Goal:** Photo upload with crop functionality

| Task | Description | Files |
|------|-------------|-------|
| T014 | Create PhotoUploader component | components/cv-editor/PhotoUploader.tsx |
| T015 | Implement image crop modal | components/cv-editor/PhotoCropModal.tsx |
| T016 | Add photo to template preview | Update templates |
| T017 | Handle photo removal | PhotoUploader.tsx |

### Phase 4: Inline Editing (US3)
**Goal:** Click-to-edit functionality

| Task | Description | Files |
|------|-------------|-------|
| T018 | Create EditableField component | components/cv-editor/EditableField.tsx |
| T019 | Create EditableTextArea component | components/cv-editor/EditableTextArea.tsx |
| T020 | Implement contact editing | Update TemplatePreview |
| T021 | Implement summary editing | Update TemplatePreview |
| T022 | Implement experience editing | Update TemplatePreview |
| T023 | Implement skills editing | Update TemplatePreview |
| T024 | Implement education editing | Update TemplatePreview |

### Phase 5: Section Management (US4)
**Goal:** Drag & drop section reordering

| Task | Description | Files |
|------|-------------|-------|
| T025 | Create SectionManager | components/cv-editor/SectionManager.tsx |
| T026 | Create SectionItem | components/cv-editor/SectionItem.tsx |
| T027 | Implement drag & drop | SectionManager.tsx |
| T028 | Implement section hiding | SectionManager.tsx |
| T029 | Implement item adding | SectionItem.tsx |
| T030 | Implement item deletion | SectionItem.tsx |

### Phase 6: Undo/Redo & Toolbar (US3, US4)
**Goal:** History management and controls

| Task | Description | Files |
|------|-------------|-------|
| T031 | Create useUndoRedo hook | hooks/useUndoRedo.ts |
| T032 | Create EditorToolbar | components/cv-editor/EditorToolbar.tsx |
| T033 | Implement undo functionality | EditorContext.tsx |
| T034 | Implement redo functionality | EditorContext.tsx |
| T035 | Add keyboard shortcuts | CVEditor.tsx |

### Phase 7: PDF Generation (US5)
**Goal:** Enhanced PDF with templates

| Task | Description | Files |
|------|-------------|-------|
| T036 | Create generate-pdf-v2 API | app/api/generate-pdf-v2/route.ts |
| T037 | Update PDF generator | lib/pdf-generator.ts |
| T038 | Add template-specific HTML | lib/templates/*.tsx |
| T039 | Handle photo in PDF | pdf-generator.ts |
| T040 | Test all templates | Manual testing |

### Phase 8: Integration & Polish
**Goal:** Connect to main flow

| Task | Description | Files |
|------|-------------|-------|
| T041 | Create main CVEditor | components/cv-editor/CVEditor.tsx |
| T042 | Update page.tsx flow | app/page.tsx |
| T043 | Add loading states | CVEditor.tsx |
| T044 | Add error handling | CVEditor.tsx |
| T045 | Add translations | lib/translations.ts |
| T046 | Mobile responsiveness | All components |
| T047 | Final testing | Manual testing |

## User Flow

```
[Optimize CV]
    ↓
[Show Template Selector]
    ↓
[User selects template] → [Live Preview with CV data]
    ↓
[User can:]
  - Upload/crop photo
  - Click any text to edit
  - Drag sections to reorder
  - Hide/show sections
  - Add new items
  - Undo/Redo changes
    ↓
[Click "Download PDF"]
    ↓
[PDF generated with selected template]
```

## Key Decisions

1. **Client-side photo processing**: No server upload for privacy
2. **localStorage persistence**: Auto-save without backend
3. **Template as React components**: Easy to maintain and style
4. **Limited history**: 20 actions max to save memory
5. **Debounced auto-save**: 500ms delay to reduce writes

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Large photo files | Compress to max 500KB, resize to 400x400 |
| localStorage limits | Warn at 4MB, clear old data |
| Template rendering performance | Memoize expensive renders |
| PDF generation timeout | Show progress, allow retry |
| Mobile touch issues | Use @dnd-kit touch sensors |

## Testing Strategy

1. **Unit tests**: Editor reducer, state management
2. **Component tests**: EditableField, PhotoUploader
3. **Integration tests**: Full edit flow
4. **Visual tests**: Template rendering
5. **E2E tests**: Upload → Edit → Download flow
