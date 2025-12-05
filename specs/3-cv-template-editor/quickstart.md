# Quickstart: CV Template Editor

## Prerequisites

- Node.js 18+
- Existing CV optimizer feature (2-cv-optimizer) completed
- OpenRouter API key configured

## Setup

### 1. Install Dependencies

```bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities react-image-crop
```

### 2. Create Type Definitions

Create `src/types/cv-editor.ts` with editor types from data-model.md

### 3. File Structure

```
src/
├── components/cv-editor/    # All editor components
├── contexts/EditorContext.tsx
├── hooks/useEditorState.ts
├── lib/templates/           # Template components
└── app/api/generate-pdf-v2/ # Enhanced PDF API
```

## Development Order

1. **Types & Context** (T001-T005)
2. **Templates** (T006-T013)
3. **Photo Upload** (T014-T017)
4. **Inline Editing** (T018-T024)
5. **Section Management** (T025-T030)
6. **Undo/Redo** (T031-T035)
7. **PDF Generation** (T036-T040)
8. **Integration** (T041-T047)

## Key Components

### EditorContext

```typescript
// contexts/EditorContext.tsx
const EditorContext = createContext<EditorContextType | null>(null);

export function EditorProvider({ children, initialCV }: Props) {
  const [state, dispatch] = useReducer(editorReducer, initialState);
  // ... persistence, undo/redo logic
  return (
    <EditorContext.Provider value={{ state, dispatch }}>
      {children}
    </EditorContext.Provider>
  );
}
```

### Template Component Pattern

```typescript
// lib/templates/professional.tsx
export function ProfessionalTemplate({ cv, photo, onFieldEdit }: TemplateProps) {
  return (
    <div className="professional-template">
      {photo && <img src={photo} className="profile-photo" />}
      <EditableField
        value={cv.contact.fullName}
        onEdit={(value) => onFieldEdit('contact', 'fullName', value)}
      />
      {/* ... rest of template */}
    </div>
  );
}
```

### EditableField Pattern

```typescript
// components/cv-editor/EditableField.tsx
export function EditableField({ value, onEdit, className }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (isEditing) {
    return (
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          onEdit(draft);
          setIsEditing(false);
        }}
        autoFocus
      />
    );
  }

  return (
    <span onClick={() => setIsEditing(true)} className={className}>
      {value}
    </span>
  );
}
```

## Testing Commands

```bash
# Development
npm run dev

# Type check
npm run type-check

# Build
npm run build
```

## Common Issues

### Photo not showing in PDF
- Ensure photo is base64 data URL
- Check image size < 500KB
- Verify template has photo position

### Drag & drop not working on mobile
- Import touch sensor from @dnd-kit
- Add touch-action CSS

### localStorage quota exceeded
- Implement cleanup for old data
- Compress photo before storing

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| /api/generate-pdf-v2 | POST | Generate PDF with template |

## Next Steps After Implementation

1. Add more templates
2. Template color customization
3. Cloud storage option
4. Share CV link feature
