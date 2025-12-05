# Feature Specification: CV Template Editor

## Overview

### Problem Statement
Kullanıcılar CV'lerini optimize ettikten sonra profesyonel görünümlü bir PDF çıktısı almak istiyorlar. Mevcut sistemde tek bir şablon var ve kullanıcılar kendi fotoğraflarını ekleyemiyor veya içeriği özelleştiremiyor. Bu durum kullanıcı deneyimini ve CV'nin kişiselleştirilmesini kısıtlıyor.

### Proposed Solution
Birden fazla profesyonel CV şablonu sunan, canlı önizleme ile şablon üzerinde optimize edilmiş CV'yi gösteren, fotoğraf yükleme ve inline düzenleme imkanı sağlayan interaktif bir CV editörü.

### Target Users
- İş arayan profesyoneller
- Kariyer değiştirmek isteyen çalışanlar
- Yeni mezunlar
- CV'lerini güncellemek isteyen herkes

## User Scenarios & Testing

### US1: Şablon Seçimi ve Canlı Önizleme
**Öncelik:** P1 (Kritik)

**Senaryo:** Kullanıcı optimize edilmiş CV'si için şablon seçer
**Aktör:** İş arayan kullanıcı
**Ön Koşul:** Kullanıcının optimize edilmiş bir CV'si var

**Akış:**
1. Kullanıcı "CV'yi Optimize Et" işlemini tamamlar
2. Sistem şablon seçim ekranını gösterir
3. Kullanıcı mevcut şablonları küçük önizlemelerle görür (minimum 4 şablon)
4. Kullanıcı bir şablona tıklar
5. Sistem seçilen şablonu tam boyutta, optimize edilmiş CV verileriyle dolu olarak gösterir
6. Kullanıcı farklı şablonlar arasında geçiş yapabilir
7. Önizleme anında güncellenir

**Kabul Kriterleri:**
- [ ] En az 4 farklı profesyonel şablon mevcut
- [ ] Şablon küçük resimleri (thumbnail) görünür
- [ ] Seçilen şablon canlı önizlemede optimize edilmiş CV verileriyle gösterilir
- [ ] Şablonlar arası geçiş 1 saniyeden kısa sürede gerçekleşir
- [ ] Önizleme hem mobil hem masaüstünde düzgün görünür

---

### US2: Fotoğraf Yükleme
**Öncelik:** P1 (Kritik)

**Senaryo:** Kullanıcı CV'sine profil fotoğrafı ekler
**Aktör:** İş arayan kullanıcı
**Ön Koşul:** Kullanıcı şablon seçim/düzenleme ekranında

**Akış:**
1. Kullanıcı fotoğraf ekleme alanını görür
2. Kullanıcı "Fotoğraf Yükle" butonuna tıklar
3. Sistem dosya seçici açar (JPG, PNG, WEBP destekli)
4. Kullanıcı fotoğraf seçer
5. Sistem fotoğrafı yükler ve önizlemede gösterir
6. Kullanıcı fotoğrafı kırpabilir (opsiyonel)
7. Fotoğraf şablondaki belirlenen alana yerleştirilir

**Kabul Kriterleri:**
- [ ] JPG, PNG, WEBP formatları desteklenir
- [ ] Maksimum dosya boyutu 5MB
- [ ] Fotoğraf yükleme süresi 3 saniyeden kısa
- [ ] Fotoğraf şablonda doğru konumda görünür
- [ ] Fotoğraf kaldırma seçeneği mevcut
- [ ] Fotoğraf olmadan da CV oluşturulabilir

---

### US3: Inline Düzenleme
**Öncelik:** P1 (Kritik)

**Senaryo:** Kullanıcı şablon üzerinde doğrudan metin düzenler
**Aktör:** İş arayan kullanıcı
**Ön Koşul:** Kullanıcı şablon önizleme ekranında

**Akış:**
1. Kullanıcı düzenlemek istediği metne tıklar
2. Metin düzenlenebilir hale gelir (input/textarea)
3. Kullanıcı metni değiştirir
4. Kullanıcı alan dışına tıklar veya Enter'a basar
5. Değişiklik anında önizlemeye yansır
6. Kullanıcı istediği kadar alanı düzenleyebilir

**Düzenlenebilir Alanlar:**
- Ad Soyad
- İletişim bilgileri (email, telefon, konum)
- Profesyonel özet
- İş deneyimi başlıkları ve açıklamaları
- Eğitim bilgileri
- Beceri isimleri ve seviyeleri
- Proje açıklamaları

**Kabul Kriterleri:**
- [ ] Tüm metin alanları tıklanarak düzenlenebilir
- [ ] Düzenleme modu görsel olarak belirgin (border, arka plan rengi)
- [ ] Değişiklikler anında önizlemeye yansır
- [ ] Boş alan bırakılamaz (zorunlu alanlar için)
- [ ] Uzun metinler için otomatik satır kaydırma

---

### US4: Bölüm Yönetimi
**Öncelik:** P2 (Önemli)

**Senaryo:** Kullanıcı CV bölümlerini yönetir
**Aktör:** İş arayan kullanıcı
**Ön Koşul:** Kullanıcı şablon düzenleme ekranında

**Akış - Bölüm Silme:**
1. Kullanıcı silmek istediği bölümün yanındaki silme ikonuna tıklar
2. Sistem onay ister
3. Kullanıcı onaylar
4. Bölüm CV'den kaldırılır

**Akış - Bölüm Sıralama:**
1. Kullanıcı bölümün sürükleme tutamacını tutar
2. Bölümü istediği konuma sürükler
3. Bölümü bırakır
4. CV bölüm sırası güncellenir

**Akış - Öğe Ekleme:**
1. Kullanıcı bir bölümde "Yeni Ekle" butonuna tıklar
2. Boş bir öğe eklenir (yeni iş deneyimi, yeni beceri vb.)
3. Kullanıcı yeni öğeyi düzenler

**Kabul Kriterleri:**
- [ ] Her bölüm silinebilir (en az 1 bölüm kalmalı)
- [ ] Bölümler sürükle-bırak ile sıralanabilir
- [ ] Her bölüme yeni öğe eklenebilir
- [ ] Silme işlemi geri alınabilir (Undo)
- [ ] Sıralama anında önizlemeye yansır

---

### US5: PDF İndirme
**Öncelik:** P1 (Kritik)

**Senaryo:** Kullanıcı düzenlenmiş CV'yi PDF olarak indirir
**Aktör:** İş arayan kullanıcı
**Ön Koşul:** Kullanıcı şablon düzenleme işlemini tamamlamış

**Akış:**
1. Kullanıcı "PDF İndir" butonuna tıklar
2. Sistem PDF oluşturma işlemini başlatır
3. İlerleme göstergesi görünür
4. PDF oluşturulur ve otomatik indirilir
5. Dosya adı: "[Ad_Soyad]_CV.pdf"

**Kabul Kriterleri:**
- [ ] PDF tüm düzenlemeleri içerir
- [ ] Fotoğraf PDF'te doğru şekilde görünür
- [ ] PDF A4 formatında
- [ ] PDF oluşturma 10 saniyeden kısa sürer
- [ ] PDF dosya boyutu 2MB'dan küçük

## Functional Requirements

### FR1: Şablon Sistemi
- FR1.1: Sistem en az 4 farklı profesyonel CV şablonu sunmalı
- FR1.2: Her şablonun küçük önizleme resmi (thumbnail) olmalı
- FR1.3: Şablonlar ATS uyumlu tasarıma sahip olmalı
- FR1.4: Şablonlar responsive olmalı (önizleme için)

### FR2: Fotoğraf Yönetimi
- FR2.1: Sistem JPG, PNG, WEBP formatlarını kabul etmeli
- FR2.2: Maksimum dosya boyutu 5MB olmalı
- FR2.3: Fotoğraflar otomatik olarak uygun boyuta küçültülmeli
- FR2.4: Fotoğraf kırpma özelliği sunulmalı

### FR3: Düzenleme Sistemi
- FR3.1: Tüm metin alanları inline düzenlenebilir olmalı
- FR3.2: Değişiklikler otomatik kaydedilmeli (yerel depolama)
- FR3.3: Düzenleme geçmişi tutulmalı (Undo/Redo)

### FR4: Bölüm Yönetimi
- FR4.1: Bölümler sürükle-bırak ile sıralanabilmeli
- FR4.2: Bölümler silinebilmeli
- FR4.3: Bölümlere yeni öğeler eklenebilmeli
- FR4.4: Minimum 1 bölüm kalmalı

### FR5: PDF Oluşturma
- FR5.1: PDF seçilen şablon tasarımında oluşturulmalı
- FR5.2: Fotoğraf PDF'e dahil edilmeli
- FR5.3: PDF A4 formatında olmalı
- FR5.4: PDF dosya adı kullanıcı adını içermeli

## Success Criteria

1. **Şablon Çeşitliliği:** En az 4 farklı profesyonel şablon sunulur
2. **Kullanıcı Memnuniyeti:** Kullanıcıların %80'i şablon seçeneklerinden memnun kalır
3. **Düzenleme Kolaylığı:** Kullanıcılar ortalama 5 dakikada CV düzenlemeyi tamamlar
4. **Performans:** Şablon değişimi 1 saniyeden kısa sürer
5. **PDF Kalitesi:** Oluşturulan PDF'ler baskı kalitesinde ve ATS uyumlu olur
6. **Tamamlama Oranı:** Şablon editörünü açan kullanıcıların %70'i PDF indirir

## Key Entities

### Template
- id: Benzersiz şablon kimliği
- name: Şablon adı
- thumbnail: Küçük önizleme resmi
- layout: Şablon yapısı (bölüm sıralaması, stil)
- colorScheme: Renk şeması

### UserPhoto
- id: Benzersiz kimlik
- originalFile: Orijinal dosya
- croppedFile: Kırpılmış dosya
- position: Fotoğraf konumu (x, y)

### EditableCV
- baseCV: Optimize edilmiş CV verisi
- selectedTemplate: Seçilen şablon
- userPhoto: Kullanıcı fotoğrafı
- customizations: Yapılan düzenlemeler
- sectionOrder: Bölüm sıralaması

## Assumptions

1. Kullanıcı zaten CV'sini optimize etmiş durumda (optimize edilmiş CV verisi mevcut)
2. Şablonlar HTML/CSS tabanlı olacak ve Puppeteer ile PDF'e dönüştürülecek
3. Fotoğraflar tarayıcıda işlenecek (client-side), sunucuya yüklenmeyecek
4. Yerel depolama (localStorage) düzenlemeleri geçici olarak saklamak için kullanılacak
5. Drag & drop için modern tarayıcı desteği yeterli

## Dependencies

- Mevcut CV optimizasyon sistemi (2-cv-optimizer)
- Puppeteer PDF oluşturma altyapısı
- Tarayıcı File API desteği

## Out of Scope

- Şablon oluşturucu (kullanıcıların kendi şablonlarını tasarlaması)
- Bulut depolama (CV'lerin sunucuda saklanması)
- Çoklu CV yönetimi
- Şablon özelleştirme (renk, font değişikliği)
- Video CV desteği
