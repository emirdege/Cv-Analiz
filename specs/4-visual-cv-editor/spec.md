# Feature Specification: Visual CV Editor

**Feature ID**: 4-visual-cv-editor
**Created**: 2024-12-05
**Status**: Draft
**Owner**: Development Team

## Overview

### Problem Statement

Kullanıcılar CV şablonlarını tam olarak özelleştirememektedir. Mevcut düzenleyici sadece metin içeriğini değiştirmeye izin vermektedir. Kullanıcılar font boyutlarını, elemanların pozisyonlarını, fotoğraf yerleşimini ve metin alanlarının boyutlarını görsel olarak düzenleyemez durumdadır.

### Proposed Solution

Sürükle-bırak destekli tam görsel bir CV düzenleyici oluşturulacaktır. Bu düzenleyici ile kullanıcılar:
- Font boyutlarını değiştirebilecek
- Fotoğraf pozisyonunu sayfada serbestçe değiştirebilecek
- Metin bölümlerinin yerlerini sürükleyerek düzenleyebilecek
- Elemanları büyütüp küçültebilecek
- Tüm değişiklikleri canlı önizleme ile görebilecek

### Target Users

- CV oluşturmak isteyen iş arayanlar
- Profesyonel görünümlü CV tasarlamak isteyen kullanıcılar
- Tasarım özgürlüğü arayan yaratıcı profesyoneller

### Success Criteria

1. Kullanıcılar herhangi bir metin elemanının font boyutunu 30 saniye içinde değiştirebilir
2. Kullanıcılar fotoğrafı sayfanın herhangi bir yerine 5 saniye içinde taşıyabilir
3. Kullanıcılar bölüm sıralarını sürükle-bırak ile 10 saniye içinde değiştirebilir
4. Tüm değişiklikler anlık olarak önizlemede görünür (1 saniyeden kısa gecikme)
5. Kullanıcıların %90'ı eğitim almadan düzenleyiciyi kullanabilir
6. Değişiklikler PDF çıktısına doğru şekilde yansır

## Functional Requirements

### FR-1: Font Boyutu Düzenleme

**Açıklama**: Kullanıcılar CV içindeki metin elemanlarının font boyutlarını değiştirebilmelidir.

**Kabul Kriterleri**:
- Kullanıcı herhangi bir metin elemanına tıklayarak seçebilir
- Seçili eleman için font boyutu kontrolleri görünür
- Font boyutu 8pt ile 72pt arasında ayarlanabilir
- Değişiklik anlık olarak önizlemede görünür
- Farklı bölümler için farklı font boyutları ayarlanabilir (başlık, içerik, tarih vb.)

### FR-2: Fotoğraf Pozisyonlama

**Açıklama**: Kullanıcılar profil fotoğrafını sayfa üzerinde serbestçe konumlandırabilmelidir.

**Kabul Kriterleri**:
- Fotoğraf sürükle-bırak ile taşınabilir
- Fotoğraf sayfa sınırları içinde herhangi bir yere yerleştirilebilir
- Fotoğraf boyutu köşelerden sürükleyerek değiştirilebilir
- Snap-to-grid özelliği ile hizalama yardımı sağlanır
- Fotoğraf şekli seçilebilir (daire, kare, yuvarlak köşeli)

### FR-3: Bölüm Pozisyonlama

**Açıklama**: Kullanıcılar CV bölümlerini (Deneyim, Eğitim, Beceriler vb.) sürükleyerek yeniden düzenleyebilmelidir.

**Kabul Kriterleri**:
- Tüm bölümler sürükle-bırak ile taşınabilir
- Bölüm sırası değiştirilebilir
- Bölümler sol/sağ sütunlar arasında taşınabilir
- Bölümler gizlenebilir/gösterilebilir
- Değişiklikler geri alınabilir (undo/redo)

### FR-4: Eleman Boyutlandırma

**Açıklama**: Kullanıcılar metin alanlarının ve diğer elemanların boyutlarını değiştirebilmelidir.

**Kabul Kriterleri**:
- Metin alanları genişletilebilir/daraltılabilir
- Bölüm genişlikleri ayarlanabilir
- Minimum ve maksimum boyut sınırları uygulanır
- Boyut değişiklikleri sayfa düzenini bozmaz

### FR-5: Stil Özelleştirme

**Açıklama**: Kullanıcılar temel stil özelliklerini (renk, font ailesi) değiştirebilmelidir.

**Kabul Kriterleri**:
- Ana renk paleti seçilebilir
- Font ailesi seçilebilir (en az 5 font seçeneği)
- Metin hizalama değiştirilebilir (sol, orta, sağ)
- Başlık stilleri özelleştirilebilir

### FR-6: Canlı Önizleme

**Açıklama**: Tüm değişiklikler anlık olarak görsel önizlemede yansımalıdır.

**Kabul Kriterleri**:
- Değişiklikler 500ms içinde önizlemede görünür
- Önizleme A4 sayfa boyutunda gösterilir
- Zoom in/out ile önizleme büyütülebilir/küçültülebilir
- Önizleme PDF çıktısıyla tutarlıdır

### FR-7: Değişiklik Yönetimi

**Açıklama**: Kullanıcılar değişiklikleri geri alabilir ve ileri alabilir.

**Kabul Kriterleri**:
- Sınırsız geri alma (undo) desteği
- Sınırsız ileri alma (redo) desteği
- Klavye kısayolları çalışır (Ctrl+Z, Ctrl+Shift+Z)
- Tüm değişiklikler otomatik kaydedilir

## User Scenarios & Testing

### Senaryo 1: Font Boyutu Değiştirme

**Kullanıcı hikayesi**: Bir kullanıcı olarak, isim başlığımı daha büyük yapmak istiyorum.

**Adımlar**:
1. Kullanıcı CV düzenleyicisini açar
2. İsim alanına tıklar
3. Font boyutu kontrolü görünür
4. Slider veya sayı girişi ile boyutu artırır
5. Değişiklik önizlemede anlık görünür
6. PDF indirildiğinde yeni boyut korunur

**Beklenen sonuç**: İsim başlığı belirlenen boyutta görünür.

### Senaryo 2: Fotoğraf Taşıma

**Kullanıcı hikayesi**: Bir kullanıcı olarak, fotoğrafımı sağ üst köşeden sol tarafa taşımak istiyorum.

**Adımlar**:
1. Kullanıcı fotoğrafa tıklar
2. Fotoğrafı sürüklemeye başlar
3. İstediği konuma bırakır
4. Fotoğraf yeni konumda sabitlenir
5. PDF çıktısında fotoğraf yeni konumda görünür

**Beklenen sonuç**: Fotoğraf kullanıcının seçtiği konumda görüntülenir.

### Senaryo 3: Bölüm Sırası Değiştirme

**Kullanıcı hikayesi**: Bir kullanıcı olarak, Beceriler bölümünü Deneyim bölümünden önce göstermek istiyorum.

**Adımlar**:
1. Kullanıcı Beceriler bölüm başlığını tutar
2. Deneyim bölümünün üzerine sürükler
3. Bırakır
4. Bölüm sırası güncellenir

**Beklenen sonuç**: Beceriler bölümü Deneyim'den önce görünür.

### Senaryo 4: Çoklu Düzenleme ve Geri Alma

**Kullanıcı hikayesi**: Bir kullanıcı olarak, birden fazla değişiklik yaptıktan sonra bazılarını geri almak istiyorum.

**Adımlar**:
1. Kullanıcı font boyutunu değiştirir
2. Fotoğrafı taşır
3. Bölüm sırasını değiştirir
4. Ctrl+Z ile son değişikliği geri alır
5. Ctrl+Z ile bir önceki değişikliği de geri alır
6. Ctrl+Shift+Z ile ileri alır

**Beklenen sonuç**: Her adım doğru şekilde geri/ileri alınır.

## Non-Functional Requirements

### Performans
- Sürükle-bırak işlemleri 60 FPS ile çalışmalı
- Önizleme güncellemesi 500ms'den kısa sürmeli
- 10+ bölüm ile düzenleyici akıcı çalışmalı

### Kullanılabilirlik
- Sezgisel arayüz, eğitim gerektirmemeli
- Mobil cihazlarda temel düzenleme yapılabilmeli
- Erişilebilirlik standartlarına uyumlu olmalı

### Güvenilirlik
- Değişiklikler otomatik kaydedilmeli
- Sayfa yenilense bile değişiklikler korunmalı
- Hatalı durumda veri kaybı olmamalı

## Assumptions

1. Kullanıcılar modern web tarayıcıları kullanmaktadır (Chrome, Firefox, Safari, Edge son 2 versiyon)
2. Canvas veya DOM tabanlı düzenleme kabul edilebilir
3. PDF çıktısı Puppeteer ile oluşturulmaya devam edecek
4. Mevcut şablon yapısı korunacak ancak genişletilecek
5. Türkçe ve İngilizce dil desteği gerekli
6. Temel font aileleri sistem fontları olacak (ek font yükleme yok)

## Dependencies

- Mevcut CVEditor komponenti (src/components/cv-editor/)
- EditorContext state yönetimi
- Template PDF generator
- PhotoCropper komponenti

## Out of Scope

- Çoklu sayfa CV desteği (sadece tek sayfa)
- Video veya animasyon ekleme
- Bulut tabanlı şablon paylaşımı
- Gerçek zamanlı işbirliği (colaboration)
- Özel font yükleme

## Risks & Mitigations

| Risk | Olasılık | Etki | Azaltma Stratejisi |
|------|----------|------|---------------------|
| Sürükle-bırak performans sorunları | Orta | Yüksek | Virtual DOM optimizasyonu, throttle kullanımı |
| PDF-önizleme tutarsızlığı | Yüksek | Yüksek | PDF renderer ile sıkı entegrasyon testleri |
| Karmaşık UI kullanıcıyı bunaltabilir | Orta | Orta | Progressive disclosure, basit mod/gelişmiş mod |
| Mobil deneyim zayıf olabilir | Yüksek | Düşük | Touch gesture desteği, responsive tasarım |

## Appendix

### Referans UI Örnekleri
- Canva editor
- Google Docs
- Figma

### Teknik Notlar
- React DnD veya dnd-kit kütüphanesi değerlendirilebilir
- CSS transforms ile smooth animasyonlar
- Local storage ile otomatik kaydetme
