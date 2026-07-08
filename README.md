# ☕ Sytra Cafe — QR Code Cafe Ordering & Management System

<p align="center">
  <img src="icons/logo.png" alt="Sytra Cafe Logo" width="120" />
</p>

<p align="center">
  <strong>Real-Time QR Code Cafe Ordering & Management System powered by Firebase Firestore</strong>
</p>

<p align="center">
  <a href="#-türkçe">🇹🇷 Türkçe</a> • <a href="#-english">🇬🇧 English</a>
</p>

---

<h2 id="-türkçe">🇹🇷 Türkçe</h2>

### 📌 Proje Hakkında
**Sytra Cafe**, kafe ve restoranlar için geliştirilmiş, **Firebase Firestore** destekli gerçek zamanlı (real-time) bir **QR Kodlu Sipariş ve Yönetim Sistemi**dir. 

Müşteriler masalarında bulunan QR kodları okutarak menüyü inceleyebilir, sepetlerine ürün ekleyip sipariş verebilir, görevliyi masalarına çağırabilir veya bahşiş bırakabilirler. Kafe çalışanları ve yöneticileri ise **Yönetim Paneli (`admin.html`)** üzerinden gelen siparişleri, masa durumlarını, ödemeleri ve görevli çağrılarını anlık olarak takip edebilir.

### ✨ Öne Çıkan Özellikler
- **📱 Müşteri Arayüzü (`index.html`):**
  - **QR Kod ile Masaya Özel Erişim:** URL parametresi (`?masa=X`) ile hangi masadan sipariş verildiğinin otomatik algılanması.
  - **Kategorize Edilmiş Menü:** Sıcak/Soğuk İçecekler, Tatlılar, Atıştırmalıklar, Cool Lime, Milkshake vb.
  - **Dinamik Sepet & Sipariş Oluşturma:** Ürün ekleme/çıkarma, toplam tutar hesaplama ve sipariş gönderme.
  - **Görevliyi Çağır & Bahşiş Bırak:** Tek tıkla masaya garson çağırma ve bahşiş bırakma özelliği.

- **🖥️ Yönetici & Personel Paneli (`admin.html`):**
  - **Canlı Masa Takibi:** Tüm masaların anlık doluluk ve sipariş durumunun görüntülenmesi.
  - **Sipariş Yönetimi:** Sipariş hazırlama, tamamlama ve ödeme alma süreçlerinin kontrolü.
  - **Görevli Çağrıları Listesi:** Müşterilerden gelen garson çağrılarının anlık listesi ve sesli bildirim uyarısı.
  - **Gerçek Zamanlı Senkronizasyon:** Firebase Firestore sayesinde sayfa yenilemeye gerek kalmadan anlık veri akışı.

### 🛠️ Kullanılan Teknolojiler
- **Frontend:** HTML5, Vanilla CSS3, JavaScript (ES6+)
- **Backend / Veritabanı:** Firebase Firestore (Realtime NoSQL Database)
- **QR Kod Üretimi:** Node.js (`qrcode` kütüphanesi)
- **Barındırma (Hosting):** Firebase Hosting

### 🚀 Kurulum ve Çalıştırma
1. Projeyi klonlayın:
   ```bash
   git clone https://github.com/KULLANICI_ADI/SytraCafe.git
   cd SytraCafe
   ```
2. `public/firebase-config.example.js` dosyasının kopyasını oluşturup adını `firebase-config.js` yapın ve kendi Firebase proje bilgilerinizi girin.
3. `index.html` veya `admin.html` dosyasını tarayıcınızda açın ya da VS Code **Live Server** ile çalıştırın.

---

<h2 id="-english">🇬🇧 English</h2>

### 📌 About the Project
**Sytra Cafe** is a modern, real-time **QR Code Ordering and Cafe Management System** powered by **Firebase Firestore**. 

Customers scan the QR code located on their cafe table to view the categorized digital menu, add items to their cart, place real-time orders, call staff, or leave tips. Staff and administrators use a dedicated live **Admin Dashboard (`admin.html`)** to track active tables, incoming orders, waiter calls, and payments instantly.

### ✨ Key Features
- **📱 Customer Experience (`index.html`):**
  - **Table Auto-Detection via QR Code:** Automatically recognizes table numbers from URL query parameters (`?masa=X`).
  - **Categorized Digital Menu:** Easy browsing across Hot/Cold Drinks, Desserts, Snacks, Cool Limes, Milkshakes, and more.
  - **Interactive Cart & Checkout:** Seamless item addition, option selection, quantity adjustments, and order submission.
  - **Call Waiter & Tip Support:** Instant notification alerts to call staff or add tip amounts to the table check.

- **🖥️ Admin & Staff Dashboard (`admin.html`):**
  - **Live Table Grid:** Visual overview of all tables with blinking alert indicators for incoming orders.
  - **Order Lifecycle Management:** Track orders from preparation to final payment processing.
  - **Real-Time Staff Call Notifications:** Live list of customer waiter calls paired with audio sound cues.
  - **Real-Time Firestore Sync:** Instant database updates without reloading pages.

### 🛠️ Tech Stack
- **Frontend:** HTML5, Vanilla CSS3, JavaScript (ES6+)
- **Backend / Database:** Firebase Firestore (Realtime NoSQL Database)
- **QR Code Generator:** Node.js (`qrcode` library)
- **Hosting:** Firebase Hosting

### 🚀 Getting Started
1. Clone the repository:
   ```bash
   git clone https://github.com/USERNAME/SytraCafe.git
   cd SytraCafe
   ```
2. Copy `public/firebase-config.example.js` to `public/firebase-config.js` and enter your Firebase project credentials.
3. Open `index.html` or `admin.html` in your web browser or use VS Code **Live Server**.

---

<p align="center">
  &copy; 2025 Sytra Cafe — Developed for educational & portfolio purposes.
</p>
