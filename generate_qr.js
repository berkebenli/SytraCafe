const QRCode = require('qrcode');
const fs = require('fs');

// QR Kodlarının kaydedileceği klasörü oluştur
if (!fs.existsSync('./qr_codes')) {
    fs.mkdirSync('./qr_codes'); // Klasör yoksa oluştur
}

// Firebase Hosting'deki canlı URL'nizi kullanın
const baseURL = `https://sytracafe.web.app/index.html`; // Canlı URL'niz

// 12 masa için QR Kodları oluştur
for (let i = 1; i <= 12; i++) {
    const url = `${baseURL}?masa=${i}`; // QR kod bağlantısı
    const filePath = `./qr_codes/masa_${i}.png`; // QR kodun kaydedileceği dosya yolu

    QRCode.toFile(filePath, url, (err) => {
        if (err) {
            console.error(`Masa ${i} için QR kod oluşturulamadı!`, err);
        } else {
            console.log(`Masa ${i} için QR kod başarıyla oluşturuldu: ${filePath}`);
        }
    });
}

