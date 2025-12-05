# Research: CV Template Editor

## 1. Image Cropping Library

**Decision:** react-image-crop

**Rationale:**
- Lightweight (~20KB gzipped)
- No external dependencies
- Touch-friendly for mobile
- Aspect ratio locking support
- Active maintenance

**Alternatives Considered:**
- cropperjs: Heavier, jQuery-like API
- react-easy-crop: Good but less flexible
- Native canvas: More control but more code

## 2. Drag & Drop Library

**Decision:** @dnd-kit/core + @dnd-kit/sortable

**Rationale:**
- Modern React hooks-based API
- Excellent accessibility (ARIA)
- Touch and pointer events support
- Sortable preset for list reordering
- Active community and updates

**Alternatives Considered:**
- react-beautiful-dnd: Deprecated by Atlassian
- react-dnd: Lower-level, more boilerplate
- Native HTML5 DnD: Poor mobile support

## 3. State Management for Editor

**Decision:** React Context + useReducer with localStorage persistence

**Rationale:**
- No additional dependencies
- Undo/redo easily implementable with action history
- localStorage sync for persistence
- Already using React Context pattern in project

**Alternatives Considered:**
- Zustand: Overkill for single-page editor
- Redux: Too much boilerplate
- Jotai: Good but adds dependency

## 4. CV Template Architecture

**Decision:** React components with CSS-in-JS (Tailwind)

**Rationale:**
- Templates as reusable React components
- Tailwind already in project
- Easy to convert to PDF via Puppeteer
- Print-friendly CSS support

**Alternatives Considered:**
- Handlebars templates: Less flexible
- PDF-lib direct: Complex for styled content
- Canvas-based: Harder to maintain

## 5. Photo Processing

**Decision:** Client-side with Canvas API

**Rationale:**
- No server upload needed (privacy)
- Fast processing
- Base64 encoding for PDF embedding
- Image compression built-in

**Alternatives Considered:**
- Server-side processing: Adds latency, privacy concerns
- Third-party CDN: External dependency
- WebAssembly libs: Overkill

## 6. Template Thumbnails

**Decision:** Static PNG thumbnails + lazy loading

**Rationale:**
- Pre-generated for fast initial load
- Lazy loading for performance
- Simple to maintain
- Can use Puppeteer to auto-generate

**Alternatives Considered:**
- Live mini-renders: Performance heavy
- SVG placeholders: Less realistic
- External thumbnail service: Unnecessary complexity

## 7. Undo/Redo Implementation

**Decision:** Command pattern with action stack

**Rationale:**
- Standard pattern for editors
- Easy to implement with useReducer
- Can limit history size for memory
- Supports both undo and redo

**Implementation:**
```typescript
type EditorAction = {
  type: string;
  payload: any;
  inverse?: EditorAction; // For undo
};

// Stack of past actions for undo
// Stack of undone actions for redo
```

## 8. ATS-Friendly Template Design

**Decision:** Follow ATS best practices in all templates

**Requirements:**
- Simple, clean layouts (single column preferred)
- Standard section headings
- No tables for layout (flexbox/grid for visual only)
- Machine-readable text (no text in images)
- Standard fonts (Arial, Helvetica, Times)
- Clear hierarchy with heading levels
