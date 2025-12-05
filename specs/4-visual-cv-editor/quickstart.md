# Quickstart Guide: Visual CV Editor

## Hızlı Başlangıç

Bu rehber, Visual CV Editor özelliğinin geliştirilmesine hızlıca başlamak için gereken adımları içerir.

## Önkoşullar

- Node.js 18+
- npm veya yarn
- Mevcut CV-Analiz projesi kurulu

## 1. Bağımlılıkları Kur

```bash
npm install @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities
```

## 2. Type Tanımlarını Oluştur

`src/types/visual-editor.ts` dosyasını oluştur:

```typescript
// Temel type tanımları data-model.md'den alınacak
export interface PhotoSettings {
  position: { x: number; y: number };
  size: { width: number; height: number };
  shape: 'circle' | 'square' | 'rounded';
  borderWidth: number;
  borderColor: string;
  zIndex: number;
}

// ... diğer interface'ler
```

## 3. Context Oluştur

`src/contexts/VisualEditorContext.tsx`:

```typescript
'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { VisualEditorState, VisualEditorAction } from '@/types/visual-editor';

// Context ve reducer implementasyonu
```

## 4. İlk Komponenti Oluştur

`src/components/cv-editor/visual/DraggablePhoto.tsx`:

```typescript
'use client';

import React from 'react';
import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

export function DraggablePhoto({ photo, onPositionChange }) {
  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: 'photo',
  });

  const style = {
    transform: CSS.Translate.toString(transform),
  };

  return (
    <div ref={setNodeRef} style={style} {...listeners} {...attributes}>
      {/* Photo content */}
    </div>
  );
}
```

## 5. Test Et

```bash
npm run dev
```

Tarayıcıda http://localhost:3000 adresine git ve değişiklikleri test et.

## Önemli Dosyalar

| Dosya | Açıklama |
|-------|----------|
| `spec.md` | Özellik gereksinimleri |
| `plan.md` | Uygulama planı |
| `data-model.md` | Veri modeli tanımları |
| `research.md` | Teknik kararlar |

## Geliştirme Akışı

1. Spec'i oku ve gereksinimleri anla
2. Plan'daki task'ları sırayla uygula
3. Her task sonrası test et
4. PR oluştur ve review al

## Yardım

- Sorular için spec.md ve plan.md dosyalarına başvur
- Teknik kararlar için research.md'ye bak
