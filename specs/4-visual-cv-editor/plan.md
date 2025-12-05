# Implementation Plan: Visual CV Editor

**Feature**: 4-visual-cv-editor
**Created**: 2024-12-05
**Status**: Ready for Implementation

## Technical Context

| Aspect | Decision |
|--------|----------|
| **Framework** | Next.js 14 + React 18 |
| **Drag-and-Drop** | @dnd-kit/core + @dnd-kit/sortable |
| **State Management** | React Context (mevcut EditorContext genişletilecek) |
| **Styling** | Tailwind CSS |
| **PDF Generation** | Puppeteer (mevcut) |
| **Language** | TypeScript |

## Architecture Overview

```
src/
├── components/cv-editor/
│   ├── visual/
│   │   ├── VisualEditor.tsx          # Ana görsel düzenleyici
│   │   ├── DraggablePhoto.tsx        # Sürüklenebilir fotoğraf
│   │   ├── DraggableSection.tsx      # Sürüklenebilir bölüm
│   │   ├── ResizeHandles.tsx         # Boyutlandırma tutamakları
│   │   ├── StylePanel.tsx            # Stil ayarları paneli
│   │   ├── FontSizeControl.tsx       # Font boyutu kontrolü
│   │   ├── ColorPicker.tsx           # Renk seçici
│   │   └── SnapGuides.tsx            # Hizalama çizgileri
│   └── ...
├── contexts/
│   └── VisualEditorContext.tsx       # Görsel düzenleme state
├── hooks/
│   ├── useDraggable.ts               # Sürükle hook
│   ├── useResizable.ts               # Boyutlandırma hook
│   └── useSnapToGrid.ts              # Grid snap hook
├── types/
│   └── visual-editor.ts              # Type tanımları
└── lib/
    └── visual-editor-utils.ts        # Yardımcı fonksiyonlar
```

## Implementation Phases

### Phase 1: Core Infrastructure (Temel Altyapı)

**Amaç**: Görsel düzenleme için temel altyapıyı kurmak

#### Tasks:

**T001**: @dnd-kit kurulumu ve konfigürasyonu
- `npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities`
- DndContext provider kurulumu

**T002**: Visual editor type tanımları
- `src/types/visual-editor.ts` oluştur
- PhotoSettings, SectionLayout, ElementStyle, GlobalStyles interfaces

**T003**: VisualEditorContext oluşturma
- State yönetimi için context
- Mevcut EditorContext ile entegrasyon
- Undo/redo desteği

**T004**: useSnapToGrid hook
- Grid snap mantığı
- Configurable grid size (5mm default)
- Guide lines hesaplama

---

### Phase 2: Photo Positioning (Fotoğraf Pozisyonlama)

**Amaç**: Fotoğrafı sürükle-bırak ile konumlandırma

#### Tasks:

**T005**: DraggablePhoto komponenti
- @dnd-kit ile sürüklenebilir fotoğraf
- Position state yönetimi
- Snap-to-grid entegrasyonu

**T006**: Photo resize handles
- 4 köşe + 4 kenar tutamak
- Aspect ratio koruma seçeneği
- Min/max boyut sınırları

**T007**: Photo shape selector
- Circle, square, rounded seçenekleri
- Border width/color ayarları
- Canlı önizleme

**T008**: Photo position to PDF integration
- Puppeteer HTML'de absolute positioning
- mm cinsinden konum hesaplama

---

### Phase 3: Section Reordering (Bölüm Sıralama)

**Amaç**: Bölümleri sürükleyerek yeniden sıralama

#### Tasks:

**T009**: DraggableSection komponenti
- @dnd-kit/sortable ile sıralanabilir bölümler
- Drag handle tasarımı
- Drop preview gösterimi

**T010**: Section visibility toggle
- Bölüm gizleme/gösterme
- Collapsed state
- UI feedback

**T011**: Column layout switching
- Sol/sağ sütun seçimi
- Tek/çift sütun modu
- Responsive davranış

**T012**: Section order persistence
- LocalStorage kaydetme
- PDF'e sıra aktarımı

---

### Phase 4: Font & Style Controls (Font ve Stil Kontrolleri)

**Amaç**: Metin stilleri için kontroller

#### Tasks:

**T013**: FontSizeControl komponenti
- Slider + number input
- Element type bazlı preset'ler
- Real-time preview

**T014**: FontFamilySelector komponenti
- 5+ font seçeneği
- Font preview
- Web-safe fonts

**T015**: TextAlignControl komponenti
- Left, center, right, justify
- Icon buttons
- Section/element bazlı uygulama

**T016**: Element style override sistemi
- Tek eleman seçimi
- Style panel gösterimi
- Override kaydetme

---

### Phase 5: Color Customization (Renk Özelleştirme)

**Amaç**: Renk paleti ve tema ayarları

#### Tasks:

**T017**: ColorPicker komponenti
- Hex input
- Preset renkler
- Color swatch grid

**T018**: Global color scheme
- Primary, secondary, accent renkler
- Text ve background renkler
- One-click tema değişimi

**T019**: Element-level color override
- Tek eleman için renk
- Inheritance logic
- PDF'e renk aktarımı

---

### Phase 6: Advanced Features (Gelişmiş Özellikler)

**Amaç**: İleri düzey düzenleme özellikleri

#### Tasks:

**T020**: SnapGuides komponenti
- Yatay/dikey hizalama çizgileri
- Element kenarlarına snap
- Center alignment guides

**T021**: ResizeHandles komponenti
- Genel boyutlandırma sistemi
- Bölüm genişliği ayarlama
- Min/max constraints

**T022**: Keyboard shortcuts
- Arrow keys ile pozisyon
- Shift+Arrow ile büyük adım
- Delete ile sıfırlama

**T023**: Touch gesture support
- Pinch-to-zoom
- Two-finger drag
- Mobile-friendly controls

---

### Phase 7: Integration & Polish (Entegrasyon)

**Amaç**: Mevcut sistemle entegrasyon

#### Tasks:

**T024**: VisualEditor ana komponenti
- Tüm alt komponentlerin birleşimi
- Mode switching (basic/advanced)
- Toolbar tasarımı

**T025**: CVEditor entegrasyonu
- Yeni tab: "Görsel Düzenleme"
- Mode toggle
- State senkronizasyonu

**T026**: PDF template güncelleme
- Visual state'den HTML generation
- Pozisyon/stil aktarımı
- Tutarlılık testleri

**T027**: Performance optimization
- Render throttling
- Memoization
- Virtual scrolling (if needed)

---

### Phase 8: Testing & Documentation

**Amaç**: Test ve dokümantasyon

#### Tasks:

**T028**: Unit tests
- Hook testleri
- Utility fonksiyon testleri
- State management testleri

**T029**: Integration tests
- Drag-drop flow
- PDF generation
- Undo/redo

**T030**: User guide
- Özellik açıklamaları
- Kısayol listesi
- Best practices

---

## Dependency Graph

```
Phase 1 (T001-T004)
    │
    ├─── Phase 2 (T005-T008) ────┐
    │                            │
    ├─── Phase 3 (T009-T012) ────┼─── Phase 6 (T020-T023)
    │                            │           │
    ├─── Phase 4 (T013-T016) ────┤           │
    │                            │           │
    └─── Phase 5 (T017-T019) ────┘           │
                                             │
                                    Phase 7 (T024-T027)
                                             │
                                    Phase 8 (T028-T030)
```

## Risk Mitigation

| Risk | Mitigation |
|------|------------|
| Performans sorunları | Throttle, memoization, RAF kullanımı |
| PDF tutarsızlığı | Aynı CSS kullanımı, integration testler |
| Karmaşık UI | Progressive disclosure, basic/advanced mod |

## Success Metrics

- [ ] Fotoğraf 5 saniyede taşınabilir
- [ ] Font boyutu 30 saniyede değiştirilebilir
- [ ] Bölüm sırası 10 saniyede değiştirilebilir
- [ ] Tüm değişiklikler PDF'e yansır
- [ ] 60 FPS sürükle-bırak performansı

## Next Steps

1. `/speckit.tasks` ile görev listesi oluştur
2. Phase 1'den başla
3. Her phase sonunda test ve review
