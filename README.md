# ☕ Sytra Cafe — QR Kodlu Akıllı Kafe Sipariş ve Yönetim Sistemi

<p align="center">
  <img src="icons/logo.png" alt="Sytra Cafe Logo" width="120" />
</p>

<p align="center">
  <strong>Müşteriler için QR kodlu temassız menü ve sipariş & Yöneticiler için gerçek zamanlı yönetim paneli</strong>
</p>

---

## 📌 Proje Hakkında

**Sytra Cafe**, kafe ve restoranlar için geliştirilmiş, **Firebase Firestore** destekli gerçek zamanlı (real-time) bir **QR Kodlu Sipariş ve Yönetim Sistemi**dir. 

Müşteriler masalarında bulunan QR kodları okutarak menüyü inceleyebilir, sepetlerine ürün ekleyip sipariş verebilir, görevliyi masalarına çağırabilir veya bahşiş bırakabilirler. Kafe çalışanları ve yöneticileri ise **Yönetim Paneli (`admin.html`)** üzerinden gelen siparişleri, masa durumlarını, ödemeleri ve görevli çağrılarını anlık olarak takip edebilir.

---

## ✨ Öne Çıkan Özellikler

### 📱 Müşteri Arayüzü (`index.html`)
- **QR Kod ile Masaya Özel Erişim:** URL parametresi (`?masa=X`) ile hangi masadan sipariş verildiğinin otomatik algılanması.
- **Kategorize Edilmiş Menü:** Sıcak/Soğuk İçecekler, Tatlılar, Atıştırmalıklar, Cool Lime, Milkshake vb. kategoriler.
- **Dinamik Sepet & Sipariş Oluşturma:** Ürün ekleme/çıkarma, toplam tutar hesaplama ve sipariş gönderme.
- **Görevliyi Çağır:** Tek tıkla masaya garson/görevli çağırma bildirimi.
- **Bahşiş Bırakma:** Kolay bahşiş bırakma seçeneği.

### 🖥️ Yönetici & Personel Paneli (`admin.html`)
- **Canlı Masa Takibi:** Tüm masaların anlık doluluk ve sipariş durumunun görüntülenmesi.
- **Sipariş Yönetimi:** Sipariş hazırlama, tamamlama ve ödeme alma süreçlerinin kontrolü.
- **Görevli Çağrıları Listesi:** Müşterilerden gelen garson çağrılarının anlık listesi ve yönetimi.
- **Gerçek Zamanlı Senkronizasyon:** Firebase Firestore sayesinde sayfa yenilemeye gerek kalmadan anlık veri akışı.

---

## 📸 Ekran Görüntüleri

| Müşteri Arayüzü | Yönetim Paneli |
| :---: | :---: |
| *(Projeye ait ekran görüntüleri kök dizinde yer almaktadır: `projess.png`, `adminpanelss.png`)* | *(Yönetim paneli detayları: `adminpanelss2.png`, `staffss3.png`)* |

---

## 🛠️ Kullanılan Teknolojiler

- **Frontend:** HTML5, Vanilla CSS3, JavaScript (ES6+)
- **Backend / Veritabanı:** Firebase Firestore (Realtime NoSQL Database)
- **QR Kod Üretimi:** Node.js (`qrcode` kütüphanesi)
- **Barındırma (Hosting):** Firebase Hosting

---

## 🚀 Kurulum ve Çalıştırma

1. **Projeyi Klonlayın:**
   ```bash
   git clone https://github.com/KULLANICI_ADI/SytraCafe.git
   cd SytraCafe
   ```

2. **QR Kodları Yeniden Üretmek İsterseniz (Opsiyonel):**
   Node.js bağımlılıklarını yükleyin ve QR oluşturma betiğini çalıştırın:
   ```bash
   npm install qrcode
   node generate_qr.js
   ```

3. **Çalıştırma:**
   - Proje statik HTML/JS dosyalarından oluştuğu için `index.html` veya `admin.html` dosyasını tarayıcınızda doğrudan açabilir ya da VS Code **Live Server** eklentisi ile çalıştırabilirsiniz.

---

## 📄 Lisans

Bu proje eğitim ve geliştirme amaçlı hazırlanmıştır.
