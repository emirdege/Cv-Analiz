# Tasks: Visual CV Editor

**Feature**: 4-visual-cv-editor
**Created**: 2024-12-05
**Total Tasks**: 35

## User Story Mapping

| User Story | Priority | Description |
|------------|----------|-------------|
| US1 | P1 | Fotoğraf Pozisyonlama - Fotoğrafı sürükle-bırak ile konumlandırma |
| US2 | P1 | Font Boyutu Düzenleme - Metin elemanlarının font boyutlarını değiştirme |
| US3 | P2 | Bölüm Sıralama - Bölümleri sürükleyerek yeniden sıralama |
| US4 | P2 | Stil Özelleştirme - Renk ve font ailesi değiştirme |
| US5 | P3 | Gelişmiş Özellikler - Snap guides, keyboard shortcuts, touch support |

---

## Phase 1: Setup (Temel Kurulum)

**Amaç**: Proje bağımlılıkları ve temel altyapı

- [ ] T001 Install @dnd-kit packages: `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`
- [ ] T002 [P] Create visual editor types in `src/types/visual-editor.ts`
- [ ] T003 [P] Create utility functions in `src/lib/visual-editor-utils.ts`
- [ ] T004 Create VisualEditorContext in `src/contexts/VisualEditorContext.tsx`

---

## Phase 2: Foundational (Temel Bileşenler)

**Amaç**: Tüm user story'ler için gerekli ortak bileşenler

**Prerequisites**: Phase 1 complete

- [ ] T005 Create useSnapToGrid hook in `src/hooks/useSnapToGrid.ts`
- [ ] T006 [P] Create ResizeHandles component in `src/components/cv-editor/visual/ResizeHandles.tsx`
- [ ] T007 [P] Create SnapGuides component in `src/components/cv-editor/visual/SnapGuides.tsx`
- [ ] T008 Create DndProvider wrapper in `src/components/cv-editor/visual/DndProvider.tsx`

---

## Phase 3: User Story 1 - Fotoğraf Pozisyonlama [US1]

**Amaç**: Kullanıcılar fotoğrafı sayfada serbestçe konumlandırabilir

**Prerequisites**: Phase 2 complete

**Independent Test Criteria**:
- Fotoğraf sürükle-bırak ile taşınabilir
- Fotoğraf boyutu köşelerden değiştirilebilir
- Fotoğraf şekli seçilebilir (daire, kare, rounded)
- Değişiklikler PDF'e yansır

### Tasks:

- [ ] T009 [US1] Create DraggablePhoto component in `src/components/cv-editor/visual/DraggablePhoto.tsx`
- [ ] T010 [US1] Add photo position state to VisualEditorContext in `src/contexts/VisualEditorContext.tsx`
- [ ] T011 [US1] Create PhotoShapeSelector component in `src/components/cv-editor/visual/PhotoShapeSelector.tsx`
- [ ] T012 [US1] Integrate photo resize handles in `src/components/cv-editor/visual/DraggablePhoto.tsx`
- [ ] T013 [US1] Update PDF template for photo positioning in `src/lib/template-pdf-generator.ts`
- [ ] T014 [US1] Add photo position controls to StylePanel in `src/components/cv-editor/visual/StylePanel.tsx`

---

## Phase 4: User Story 2 - Font Boyutu Düzenleme [US2]

**Amaç**: Kullanıcılar metin elemanlarının font boyutlarını değiştirebilir

**Prerequisites**: Phase 2 complete (can run parallel with US1)

**Independent Test Criteria**:
- Metin elemanına tıklayarak seçilebilir
- Font boyutu slider ile değiştirilebilir
- Değişiklik anlık önizlemede görünür
- PDF'de doğru font boyutu kullanılır

### Tasks:

- [ ] T015 [P] [US2] Create FontSizeControl component in `src/components/cv-editor/visual/FontSizeControl.tsx`
- [ ] T016 [P] [US2] Create FontFamilySelector component in `src/components/cv-editor/visual/FontFamilySelector.tsx`
- [ ] T017 [US2] Create TextAlignControl component in `src/components/cv-editor/visual/TextAlignControl.tsx`
- [ ] T018 [US2] Add element style state to VisualEditorContext in `src/contexts/VisualEditorContext.tsx`
- [ ] T019 [US2] Create SelectableElement wrapper in `src/components/cv-editor/visual/SelectableElement.tsx`
- [ ] T020 [US2] Update PDF templates to use custom font styles in `src/lib/template-pdf-generator.ts`

---

## Phase 5: User Story 3 - Bölüm Sıralama [US3]

**Amaç**: Kullanıcılar CV bölümlerini sürükleyerek yeniden sıralayabilir

**Prerequisites**: Phase 2 complete (can run parallel with US1, US2)

**Independent Test Criteria**:
- Bölümler sürükle-bırak ile taşınabilir
- Bölüm sırası değiştirilir ve kaydedilir
- Bölümler gizlenebilir/gösterilebilir
- PDF'de yeni sıra yansır

### Tasks:

- [ ] T021 [US3] Create DraggableSection component in `src/components/cv-editor/visual/DraggableSection.tsx`
- [ ] T022 [US3] Create SortableSectionList component in `src/components/cv-editor/visual/SortableSectionList.tsx`
- [ ] T023 [US3] Add section layout state to VisualEditorContext in `src/contexts/VisualEditorContext.tsx`
- [ ] T024 [US3] Create SectionVisibilityToggle component in `src/components/cv-editor/visual/SectionVisibilityToggle.tsx`
- [ ] T025 [US3] Create ColumnLayoutSwitcher component in `src/components/cv-editor/visual/ColumnLayoutSwitcher.tsx`
- [ ] T026 [US3] Update PDF templates for section ordering in `src/lib/template-pdf-generator.ts`

---

## Phase 6: User Story 4 - Stil Özelleştirme [US4]

**Amaç**: Kullanıcılar renk paleti ve tema ayarlarını değiştirebilir

**Prerequisites**: Phase 4 complete (needs font system)

**Independent Test Criteria**:
- Ana renk paleti seçilebilir
- Tema değişiklikleri anlık yansır
- Özel renkler girilebilir
- PDF'de renkler doğru görünür

### Tasks:

- [ ] T027 [P] [US4] Create ColorPicker component in `src/components/cv-editor/visual/ColorPicker.tsx`
- [ ] T028 [US4] Create ThemePresets component in `src/components/cv-editor/visual/ThemePresets.tsx`
- [ ] T029 [US4] Add global styles state to VisualEditorContext in `src/contexts/VisualEditorContext.tsx`
- [ ] T030 [US4] Update PDF templates for custom colors in `src/lib/template-pdf-generator.ts`

---

## Phase 7: User Story 5 - Gelişmiş Özellikler [US5]

**Amaç**: İleri düzey düzenleme özellikleri

**Prerequisites**: Phase 3, 4, 5 complete

**Independent Test Criteria**:
- Keyboard shortcuts çalışır
- Touch gestures çalışır
- Snap guides görünür

### Tasks:

- [ ] T031 [US5] Add keyboard shortcuts support in `src/hooks/useKeyboardShortcuts.ts`
- [ ] T032 [US5] Add touch gesture support in `src/hooks/useTouchGestures.ts`
- [ ] T033 [US5] Enhance SnapGuides with center alignment in `src/components/cv-editor/visual/SnapGuides.tsx`

---

## Phase 8: Integration & Polish

**Amaç**: Mevcut sistemle entegrasyon ve optimizasyon

**Prerequisites**: All US phases complete

- [ ] T034 Create VisualEditor main component in `src/components/cv-editor/visual/VisualEditor.tsx`
- [ ] T035 Integrate VisualEditor into CVEditor with new tab in `src/components/cv-editor/CVEditor.tsx`

---

## Dependency Graph

```
Phase 1 (T001-T004)
     │
     ▼
Phase 2 (T005-T008)
     │
     ├────────────────┬────────────────┐
     ▼                ▼                ▼
Phase 3 [US1]   Phase 4 [US2]   Phase 5 [US3]
(T009-T014)     (T015-T020)     (T021-T026)
     │                │                │
     │                ▼                │
     │          Phase 6 [US4]         │
     │          (T027-T030)           │
     │                │                │
     └────────────────┼────────────────┘
                      ▼
               Phase 7 [US5]
               (T031-T033)
                      │
                      ▼
               Phase 8
               (T034-T035)
```

## Parallel Execution Opportunities

### Phase 1:
- T002, T003 can run in parallel (different files)

### Phase 2:
- T006, T007 can run in parallel (different components)

### Phases 3, 4, 5:
- US1, US2, US3 can be developed in parallel after Phase 2
- Each user story is independently testable

### Phase 4:
- T015, T016 can run in parallel (different components)

### Phase 6:
- T027 can start while other US4 tasks are pending

---

## Implementation Strategy

### MVP Scope (Recommended First Delivery):
1. **Phase 1**: Setup
2. **Phase 2**: Foundational
3. **Phase 3 [US1]**: Fotoğraf Pozisyonlama

**Rationale**: Photo positioning is the most visible and requested feature.

### Incremental Delivery:
1. MVP: US1 (Photo positioning)
2. Sprint 2: US2 (Font sizing)
3. Sprint 3: US3 (Section reordering)
4. Sprint 4: US4 + US5 (Styles + Advanced)
5. Final: Integration & Polish

---

## Summary

| Metric | Value |
|--------|-------|
| **Total Tasks** | 35 |
| **Setup Tasks** | 4 |
| **Foundational Tasks** | 4 |
| **US1 Tasks** | 6 |
| **US2 Tasks** | 6 |
| **US3 Tasks** | 6 |
| **US4 Tasks** | 4 |
| **US5 Tasks** | 3 |
| **Integration Tasks** | 2 |
| **Parallel Opportunities** | 12 |

---

## Files to Create/Modify

### New Files:
```
src/types/visual-editor.ts
src/lib/visual-editor-utils.ts
src/contexts/VisualEditorContext.tsx
src/hooks/useSnapToGrid.ts
src/hooks/useKeyboardShortcuts.ts
src/hooks/useTouchGestures.ts
src/components/cv-editor/visual/
├── DndProvider.tsx
├── ResizeHandles.tsx
├── SnapGuides.tsx
├── DraggablePhoto.tsx
├── PhotoShapeSelector.tsx
├── DraggableSection.tsx
├── SortableSectionList.tsx
├── SectionVisibilityToggle.tsx
├── ColumnLayoutSwitcher.tsx
├── FontSizeControl.tsx
├── FontFamilySelector.tsx
├── TextAlignControl.tsx
├── SelectableElement.tsx
├── ColorPicker.tsx
├── ThemePresets.tsx
├── StylePanel.tsx
└── VisualEditor.tsx
```

### Files to Modify:
```
src/components/cv-editor/CVEditor.tsx
src/lib/template-pdf-generator.ts
```
