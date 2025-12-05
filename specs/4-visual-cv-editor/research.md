# Research Document: Visual CV Editor

**Feature**: 4-visual-cv-editor
**Date**: 2024-12-05

## Research Summary

Bu doküman, Visual CV Editor özelliği için yapılan teknik araştırmaları ve alınan kararları içerir.

---

## 1. Drag-and-Drop Kütüphanesi

### Karar: @dnd-kit/core

### Gerekçe:
- Modern React Hooks API kullanımı
- Yüksek performans (60 FPS sürükle-bırak)
- Accessibility (ARIA) desteği built-in
- Keyboard navigation desteği
- TypeScript tam desteği
- Aktif bakım ve geniş topluluk
- Sortable, resizable özellikler için eklentiler

### Alternatifler Değerlendirildi:
| Kütüphane | Artıları | Eksileri |
|-----------|----------|----------|
| react-beautiful-dnd | Güzel animasyonlar | Bakım durdu, sadece liste için |
| react-dnd | Esnek API | Karmaşık kurulum, düşük seviye |
| @dnd-kit/core | Modern, performanslı, erişilebilir | Öğrenme eğrisi |
| Vanilla JS | Bağımlılık yok | Çok fazla custom kod |

---

## 2. Eleman Boyutlandırma (Resize)

### Karar: Custom hook + CSS resize handles

### Gerekçe:
- @dnd-kit ile entegrasyon kolaylığı
- A4 sayfa sınırları içinde kalmayı garanti eder
- Performans için throttle uygulama imkanı
- Minimum/maksimum boyut kuralları uygulanabilir

### Uygulama Yaklaşımı:
```typescript
interface ResizableState {
  width: number;
  height: number;
  minWidth: number;
  maxWidth: number;
  minHeight: number;
  maxHeight: number;
}

// 8 resize handle: tl, t, tr, r, br, b, bl, l
```

---

## 3. Font Boyutu Yönetimi

### Karar: Bölüm bazlı stil override sistemi

### Gerekçe:
- Mevcut EditorContext yapısıyla uyumlu
- Geri alma (undo) desteği için merkezi state
- PDF renderer ile senkronizasyon kolaylığı

### Font Boyutu Aralıkları:
| Eleman Tipi | Min | Default | Max |
|-------------|-----|---------|-----|
| İsim | 18pt | 26pt | 48pt |
| Bölüm Başlığı | 10pt | 12pt | 24pt |
| İçerik | 8pt | 10pt | 16pt |
| Tarih/Meta | 7pt | 9pt | 14pt |

---

## 4. Pozisyon Yönetimi

### Karar: Absolute positioning + snap-to-grid sistemi

### Gerekçe:
- Serbest konumlandırma için gerekli
- Grid snap ile profesyonel hizalama
- PDF'e pozisyon değerlerinin direkt aktarımı

### Grid Sistemi:
- Grid boyutu: 5mm (A4 için uygun)
- Snap threshold: 10px
- Guide lines: Yatay/dikey hizalama çizgileri

---

## 5. State Yönetimi

### Karar: Mevcut EditorContext genişletilecek

### Gerekçe:
- Mevcut undo/redo altyapısını kullanır
- Auto-save özelliği hazır
- LocalStorage entegrasyonu mevcut

### Yeni State Yapısı:
```typescript
interface ElementStyles {
  fontSize?: number;
  fontFamily?: string;
  textAlign?: 'left' | 'center' | 'right';
  color?: string;
}

interface PositionedElement {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  styles: ElementStyles;
}

interface VisualEditorState {
  photoPosition: { x: number; y: number; width: number; height: number };
  photoShape: 'circle' | 'square' | 'rounded';
  sectionPositions: Map<SectionType, PositionedElement>;
  globalStyles: {
    primaryColor: string;
    fontFamily: string;
  };
}
```

---

## 6. PDF Tutarlılığı

### Karar: HTML pozisyon değerlerini birebir PDF'e aktarma

### Gerekçe:
- Puppeteer absolute positioning'i destekler
- WYSIWYG deneyimi sağlar
- Kullanıcı beklentilerini karşılar

### Uygulama:
- Önizleme ve PDF aynı HTML template'i kullanacak
- Pozisyon değerleri mm cinsinden hesaplanacak
- A4 boyutları: 210mm x 297mm

---

## 7. Performans Optimizasyonu

### Karar: Throttle + RAF + CSS Transform

### Gerekçe:
- 60 FPS hedefi için zorunlu
- DOM reflow'larını minimize eder
- Smooth animasyonlar sağlar

### Teknikler:
1. `requestAnimationFrame` ile render throttling
2. `transform: translate()` ile hareket (layout trigger yok)
3. `will-change: transform` ile GPU hızlandırma
4. Debounced state updates (önizleme için)

---

## 8. Accessibility

### Karar: Keyboard navigation + ARIA labels

### Gerekçe:
- Web erişilebilirlik standartları
- @dnd-kit'in built-in desteği

### Özellikler:
- Tab ile element seçimi
- Arrow keys ile pozisyon ayarlama (grid snap ile)
- Enter/Space ile seçim
- Escape ile iptal
- Screen reader desteği

---

## Sonuç

Tüm teknik kararlar alınmıştır. Uygulama için hazır.
