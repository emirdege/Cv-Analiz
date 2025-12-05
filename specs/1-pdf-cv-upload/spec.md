# Feature Specification: PDF CV Upload & Analysis

**Feature Branch**: `1-pdf-cv-upload`
**Created**: 2025-12-05
**Status**: Draft
**Input**: User description: "CV'yi PDF olarak gönderebilmek, PDF'in içindeki bilgileri okuyarak analiz etmesini istiyorum"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - PDF File Upload (Priority: P1)

Kullanıcı, CV'sini PDF dosyası olarak yükleyerek analiz ettirebilir. Mevcut metin yapıştırma yöntemi yerine veya ona ek olarak, kullanıcı doğrudan PDF dosyasını seçebilir veya sürükleyip bırakabilir.

**Why this priority**: Bu özellik, kullanıcı deneyimini önemli ölçüde iyileştirir. Çoğu kullanıcının CV'si zaten PDF formatında hazırdır ve metin kopyalama-yapıştırma işlemi zaman alıcı ve hata eğilimlidir.

**Independent Test**: Kullanıcı bir PDF dosyası yükleyebilir ve sistem dosyayı başarıyla kabul eder. Bu tek başına test edilebilir - dosya seçimi ve yükleme işlevi çalışır.

**Acceptance Scenarios**:

1. **Given** kullanıcı ana sayfada, **When** "PDF Yükle" butonuna tıklar ve PDF dosyası seçer, **Then** dosya kabul edilir ve dosya adı görüntülenir
2. **Given** kullanıcı ana sayfada, **When** PDF dosyasını yükleme alanına sürükleyip bırakır, **Then** dosya kabul edilir ve dosya adı görüntülenir
3. **Given** kullanıcı PDF olmayan bir dosya seçer, **When** yüklemeye çalışır, **Then** hata mesajı gösterilir: "Sadece PDF dosyaları kabul edilmektedir"

---

### User Story 2 - PDF Text Extraction (Priority: P1)

Sistem, yüklenen PDF dosyasındaki metni otomatik olarak çıkarır ve analiz için hazırlar. Kullanıcı, çıkarılan metni görebilir ve gerekirse düzenleyebilir.

**Why this priority**: PDF'den metin çıkarma, özelliğin temel işlevselliğidir. Metin çıkarılmadan analiz yapılamaz.

**Independent Test**: Yüklenen bir PDF'den metin çıkarılır ve textarea'da gösterilir. Kullanıcı çıkarılan metni onaylayabilir.

**Acceptance Scenarios**:

1. **Given** kullanıcı geçerli bir PDF yükler, **When** dosya işlenir, **Then** PDF içeriği metin olarak çıkarılır ve mevcut textarea'da görüntülenir
2. **Given** PDF içeriği başarıyla çıkarılır, **When** kullanıcı metni gözden geçirir, **Then** kullanıcı analiz öncesi metni düzenleyebilir
3. **Given** PDF şifreli veya bozuk, **When** sistem metni çıkarmaya çalışır, **Then** kullanıcıya anlaşılır hata mesajı gösterilir

---

### User Story 3 - Seamless Analysis Integration (Priority: P2)

PDF'den çıkarılan metin, mevcut analiz akışıyla sorunsuz bir şekilde entegre olur. Kullanıcı, hedef pozisyon seçip "Analiz Et" butonuna tıkladığında, mevcut ATS analiz süreci çalışır.

**Why this priority**: Bu, mevcut sistemle entegrasyonu sağlar. P1 user story'leri olmadan çalışamaz ancak tam özellik için gereklidir.

**Independent Test**: PDF'den çıkarılan metin ile standart analiz yapılır ve sonuçlar gösterilir.

**Acceptance Scenarios**:

1. **Given** PDF metni başarıyla çıkarılmış, **When** kullanıcı "Analiz Et" butonuna tıklar, **Then** mevcut AI analiz süreci çalışır ve sonuçlar gösterilir
2. **Given** PDF yüklenmiş ve hedef pozisyon seçilmiş, **When** analiz tamamlanır, **Then** ATS skoru, güçlü yönler, eksikler ve öneriler normal şekilde gösterilir

---

### User Story 4 - Input Method Toggle (Priority: P3)

Kullanıcı, metin yapıştırma ve PDF yükleme yöntemleri arasında kolayca geçiş yapabilir. Her iki yöntem de aynı arayüzde erişilebilir olur.

**Why this priority**: Kullanıcı esnekliği sağlar ancak temel işlevsellik için kritik değildir.

**Independent Test**: Kullanıcı tab veya toggle ile giriş yöntemini değiştirebilir.

**Acceptance Scenarios**:

1. **Given** kullanıcı ana sayfada, **When** giriş yöntemi sekmelerini görür, **Then** "Metin Yapıştır" ve "PDF Yükle" seçenekleri mevcut olur
2. **Given** kullanıcı "PDF Yükle" sekmesinde, **When** "Metin Yapıştır" sekmesine tıklar, **Then** textarea giriş alanı gösterilir

---

### Edge Cases

- Kullanıcı 10MB'dan büyük PDF yüklerse ne olur? (Dosya boyutu limiti belirlenmeli)
- Taranmış/görsel PDF yüklenirse ne olur? (OCR desteği olmadan metin çıkarılamaz - kullanıcıya bilgi verilmeli)
- Çok sayfalı CV PDF'i yüklenirse ne olur? (Tüm sayfalar işlenmeli)
- PDF'de tablolar, grafikler varsa ne olur? (Metin içeriği çıkarılır, görsel öğeler göz ardı edilir)
- Boş PDF yüklenirse ne olur? (Hata mesajı: "PDF'de çıkarılabilir metin bulunamadı")

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Sistem, kullanıcının PDF formatında CV dosyası yüklemesine izin VERMELI
- **FR-002**: Sistem, sürükle-bırak (drag & drop) ile dosya yüklemeyi desteklemeli
- **FR-003**: Sistem, dosya seçici (file picker) ile dosya yüklemeyi desteklemeli
- **FR-004**: Sistem, yalnızca PDF dosya formatını kabul ETMELI (diğer formatlar reddedilmeli)
- **FR-005**: Sistem, maksimum 10MB dosya boyutunu desteklemeli
- **FR-006**: Sistem, yüklenen PDF'den metin içeriğini çıkarabilmeli
- **FR-007**: Sistem, çıkarılan metni kullanıcıya göstermeli ve düzenleme imkanı sunmalı
- **FR-008**: Sistem, PDF'den çıkarılan metni mevcut analiz API'sine iletebilmeli
- **FR-009**: Sistem, şifreli veya bozuk PDF'ler için kullanıcı dostu hata mesajları göstermeli
- **FR-010**: Sistem, metin çıkarılamayan PDF'ler (örn: tamamen görsel içerik) için uyarı mesajı göstermeli
- **FR-011**: Sistem, metin yapıştırma ve PDF yükleme yöntemleri arasında geçiş yapma imkanı sunmalı
- **FR-012**: Sistem, PDF işleme sırasında yükleme göstergesi (loading indicator) göstermeli
- **FR-013**: Sistem, çok sayfalı PDF dosyalarını desteklemeli (tüm sayfalardan metin çıkarmalı)

### Key Entities

- **PDFFile**: Yüklenen PDF dosyası - dosya adı, boyutu, türü, içeriği
- **ExtractedText**: PDF'den çıkarılan metin içeriği - ham metin, sayfa sayısı, çıkarma durumu
- **UploadState**: Yükleme durumu - yükleniyor, başarılı, hata, işleniyor

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Kullanıcılar CV'lerini PDF olarak 10 saniye içinde yükleyebilmeli
- **SC-002**: PDF'den metin çıkarma işlemi 5 saniye içinde tamamlanmalı (10MB'a kadar dosyalar için)
- **SC-003**: Kullanıcıların en az %90'ı PDF yükleme özelliğini ilk denemede başarıyla kullanabilmeli
- **SC-004**: Metin içeren PDF dosyalarının en az %95'inden metin başarıyla çıkarılabilmeli
- **SC-005**: Hata durumlarının %100'ünde kullanıcıya anlaşılır hata mesajı gösterilmeli

## Assumptions

- Kullanıcıların CV'leri metin tabanlı PDF formatındadır (taranmış görüntü değil)
- OCR (görüntüden metin çıkarma) bu fazda kapsam dışıdır
- Kullanıcılar modern tarayıcı kullanmaktadır (File API desteği olan)
- Mevcut analiz API'si ve AI entegrasyonu değişmeden kalacaktır
- PDF dosyaları şifresiz olacaktır (şifreli PDF'ler reddedilecektir)

## Out of Scope

- OCR (Optical Character Recognition) - taranmış PDF'lerden metin çıkarma
- Word (DOCX) veya diğer dosya formatları desteği
- Birden fazla CV'nin toplu yüklenmesi
- Yüklenen CV'lerin sunucuda kalıcı olarak saklanması
- PDF'deki görsel öğelerin (fotoğraf, grafik) analizi
