# Data Model: Visual CV Editor

**Feature**: 4-visual-cv-editor
**Date**: 2024-12-05

## Entity Definitions

### 1. VisualEditorState

Tüm görsel düzenleme state'ini tutar.

```typescript
interface VisualEditorState {
  // Fotoğraf ayarları
  photoSettings: PhotoSettings;

  // Bölüm pozisyonları ve stilleri
  sectionLayouts: Map<SectionType, SectionLayout>;

  // Eleman bazlı stil override'ları
  elementStyles: Map<string, ElementStyle>;

  // Global stiller
  globalStyles: GlobalStyles;

  // Layout modu
  layoutMode: LayoutMode;

  // Meta
  lastModified: string;
}
```

### 2. PhotoSettings

Fotoğraf pozisyon ve görünüm ayarları.

```typescript
interface PhotoSettings {
  // Pozisyon (A4 sayfasına göre mm cinsinden)
  position: {
    x: number;      // 0-210mm
    y: number;      // 0-297mm
  };

  // Boyut
  size: {
    width: number;  // 20-100mm
    height: number; // 20-100mm
  };

  // Görünüm
  shape: 'circle' | 'square' | 'rounded';
  borderWidth: number;    // 0-5px
  borderColor: string;    // Hex color

  // Z-index (katman)
  zIndex: number;
}
```

### 3. SectionLayout

Bölüm düzeni ve pozisyonu.

```typescript
interface SectionLayout {
  sectionType: SectionType;

  // Pozisyon
  position: {
    x: number;
    y: number;
  };

  // Boyut
  size: {
    width: number;
    height: 'auto' | number;
  };

  // Sütun yerleşimi
  column: 'left' | 'right' | 'full';

  // Sıra (render order)
  order: number;

  // Görünürlük
  isVisible: boolean;
  isCollapsed: boolean;
}
```

### 4. ElementStyle

Tek bir eleman için stil override'ı.

```typescript
interface ElementStyle {
  elementId: string;
  elementType: ElementType;

  // Tipografi
  fontSize?: number;      // pt cinsinden
  fontFamily?: FontFamily;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  fontStyle?: 'normal' | 'italic';

  // Hizalama
  textAlign?: 'left' | 'center' | 'right' | 'justify';

  // Renkler
  color?: string;
  backgroundColor?: string;

  // Spacing
  marginTop?: number;
  marginBottom?: number;
  paddingTop?: number;
  paddingBottom?: number;

  // Border
  borderBottom?: {
    width: number;
    style: 'solid' | 'dashed' | 'dotted';
    color: string;
  };
}

type ElementType =
  | 'name'           // İsim başlığı
  | 'section-title'  // Bölüm başlıkları
  | 'job-title'      // İş pozisyonu
  | 'company'        // Şirket adı
  | 'date'           // Tarihler
  | 'content'        // Genel içerik
  | 'bullet'         // Madde işaretleri
  | 'skill'          // Beceri etiketleri
  | 'contact';       // İletişim bilgileri
```

### 5. GlobalStyles

Tüm CV için geçerli global stiller.

```typescript
interface GlobalStyles {
  // Ana renk paleti
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  textColor: string;
  backgroundColor: string;

  // Font ailesi
  fontFamily: FontFamily;

  // Sayfa kenar boşlukları
  pageMargins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };

  // Bölümler arası boşluk
  sectionSpacing: number;
}

type FontFamily =
  | 'Inter'
  | 'Roboto'
  | 'Open Sans'
  | 'Lato'
  | 'Montserrat'
  | 'Georgia'
  | 'Times New Roman';
```

### 6. LayoutMode

Düzen modu ve şablon tipi.

```typescript
type LayoutMode =
  | 'single-column'    // Tek sütun
  | 'two-column'       // İki sütun (eşit)
  | 'sidebar-left'     // Sol sidebar (%30/%70)
  | 'sidebar-right'    // Sağ sidebar (%70/%30)
  | 'freeform';        // Serbest pozisyonlama
```

## State Relationships

```
VisualEditorState
├── photoSettings (1:1)
├── sectionLayouts (1:N) ─── SectionLayout
│                              └── SectionType (enum)
├── elementStyles (1:N) ──── ElementStyle
│                              └── ElementType (enum)
├── globalStyles (1:1) ───── GlobalStyles
│                              └── FontFamily (enum)
└── layoutMode (enum)
```

## Validation Rules

### PhotoSettings
- `position.x`: 0 ≤ x ≤ 210
- `position.y`: 0 ≤ y ≤ 297
- `size.width`: 20 ≤ width ≤ 100
- `size.height`: 20 ≤ height ≤ 100
- `borderWidth`: 0 ≤ borderWidth ≤ 5

### ElementStyle
- `fontSize`: 7 ≤ fontSize ≤ 72
- `marginTop/Bottom`: 0 ≤ margin ≤ 50
- `paddingTop/Bottom`: 0 ≤ padding ≤ 30
- `color`: Valid hex color (#RRGGBB)

### GlobalStyles
- `pageMargins.*`: 5 ≤ margin ≤ 30
- `sectionSpacing`: 5 ≤ spacing ≤ 30

## Default Values

```typescript
const DEFAULT_PHOTO_SETTINGS: PhotoSettings = {
  position: { x: 155, y: 15 },
  size: { width: 40, height: 40 },
  shape: 'circle',
  borderWidth: 2,
  borderColor: '#E5E7EB',
  zIndex: 10,
};

const DEFAULT_GLOBAL_STYLES: GlobalStyles = {
  primaryColor: '#1E40AF',
  secondaryColor: '#3B82F6',
  accentColor: '#DBEAFE',
  textColor: '#1F2937',
  backgroundColor: '#FFFFFF',
  fontFamily: 'Inter',
  pageMargins: { top: 15, right: 15, bottom: 15, left: 15 },
  sectionSpacing: 12,
};
```

## State Transitions

### Photo Move
```
IDLE → DRAGGING → (on drop) → POSITIONED
                → (on cancel) → IDLE
```

### Element Style Change
```
IDLE → EDITING → (on save) → UPDATED
               → (on cancel) → IDLE
```

### Section Reorder
```
IDLE → DRAGGING → DROP_PREVIEW → (on drop) → REORDERED
                               → (on cancel) → IDLE
```
