// Firebase yapılandırması
var firebaseConfig = {
    apiKey: "AIzaSyBon54si_qMxR-jWCSJw5azK3O_GfxenS4",
    authDomain: "sytracafe.firebaseapp.com",
    projectId: "sytracafe",
    storageBucket: "sytracafe.firebasestorage.app",
    messagingSenderId: "37869402922",
    appId: "1:37869402922:web:903f1cb2bc008db084fc53",
    measurementId: "G-H6H5DBC2N2"
};

// Firebase'i başlat
firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    const tableGrid = document.getElementById('table-grid');
    const staffCallList = document.getElementById('staff-call-list');
    const orderDetails = document.getElementById('order-details');
    const orderInfo = document.getElementById('order-info');
    const closeOrderDetails = document.getElementById('close-order-details');

    let tableOrders = {};

    // Bildirim sesi çal
    function playNotificationSound() {
        const audio = new Audio('assets/sounds/notification.mp3'); // Ses dosyası yolu
        audio.play();
    }
    function playNotificationSound1() {
        const audio = new Audio('assets/sounds/notification1.mp3'); // Ses dosyası yolu
        audio.play();
    }
    // 12 masayı oluştur
    for (let i = 1; i <= 12; i++) {
        const table = document.createElement('div');
        table.classList.add('table');
        table.setAttribute('data-table', i);
        table.textContent = `Masa ${i}`;
        tableGrid.appendChild(table);
    }

    // Görevli çağrılarını dinle
    db.collection('staff_calls').orderBy('timestamp', 'desc').onSnapshot(snapshot => {
        staffCallList.innerHTML = ''; // Listeyi sıfırla
        snapshot.forEach(doc => {
            const call = doc.data();
            const callId = doc.id;

            const listItem = document.createElement('li');
            listItem.innerHTML = `
                Masa ${call.table_number} görevliyi çağırıyor. (${new Date(call.timestamp).toLocaleString()})
                <button class="complete-call" data-id="${callId}">Tamam</button>
            `;

            // Tamam butonuna tıklama
            listItem.querySelector('.complete-call').addEventListener('click', () => {
                db.collection('staff_calls').doc(callId).delete()
                    .then(() => {
                        alert(`Masa ${call.table_number} çağrısı tamamlandı.`);
                    })
                    .catch(error => {
                        console.error('Çağrı silinemedi:', error);
                    });
            });

            staffCallList.appendChild(listItem);

            // Bildirim sesi çal
            playNotificationSound1();
        });
    });

    db.collection('orders').orderBy('timestamp', 'asc').onSnapshot(snapshot => {
        snapshot.docChanges().forEach(change => {
            const order = change.doc.data();
            const tableNumber = String(order.table_number);
    
            if (change.type === 'added') {
                addOrderToTable(tableNumber, { ...order, customer_name: order.customer_name }, change.doc.id);
            }
        });
    });
    

// Yeni sipariş masaya ekle
function addOrderToTable(tableNumber, order, orderId) {
    const tableElement = document.querySelector(`.table[data-table="${tableNumber}"]`);
    if (!tableElement) {
        console.warn(`Masa ${tableNumber} için buton bulunamadı.`);
        return;
    }

    // Sipariş masaya ekleniyor
    if (!tableOrders[tableNumber]) {
        tableOrders[tableNumber] = [];
    }

    // ✅ Aynı ürün varsa miktar artır
    order.items.forEach(newItem => {
        const existingOrder = tableOrders[tableNumber].find(item => item.name === newItem.name);
        if (existingOrder) {
            existingOrder.quantity += newItem.quantity; // Miktarı artır
        } else {
            tableOrders[tableNumber].push({ ...newItem, id: orderId, customer_name: order.customer_name }); // Müşteri adı ekleniyor
        }
    });

    // Yanıp sönme efekti
    tableElement.classList.add('blinking');

    // Sipariş detayları için tıklama
    tableElement.onclick = () => showOrderDetails(tableNumber);
    playNotificationSound();
}

function showOrderDetails(tableNumber) {
    orderDetails.classList.remove('hidden');

    const orders = tableOrders[tableNumber];

    if (!orders || orders.length === 0) {
        orderInfo.innerHTML = `<p>Bu masa için sipariş bulunamadı!</p>`;
        document.querySelector('.table-total').classList.add('hidden'); // Toplamı gizle
        return;
    }

    // Müşteri adını alın
    const customerName = orders[0]?.customer_name || "Elif";

    // Toplam bahşişi Firebase'den çekerek hesapla
    let totalTip = 0;
    db.collection('orders')
        .where('table_number', '==', tableNumber)
        .get()
        .then(snapshot => {
            snapshot.forEach(doc => {
                const order = doc.data();
                totalTip += order.tip || 0; // Bahşiş toplamını al
            });

            // Toplam Bahşiş ve diğer bilgileri güncelle
            const tableTotal = orders.reduce((sum, order) => sum + (order.price * order.quantity), 0);

            orderInfo.innerHTML = `
                <div class="order-list">
                    <h3>Masa ${tableNumber} Siparişleri</h3>
                    <p><strong>Müşteri Adı:</strong> ${customerName}</p>
                    ${orders
                        .map(order => `
                            <div>
                                <p><strong>Ürün:</strong> ${order.name}</p>
                                <p><strong>Fiyat:</strong> ${order.price} TL</p>
                                <p><strong>Miktar:</strong> ${order.quantity}</p>
                                <p><strong>Toplam:</strong> ${(order.price * order.quantity).toFixed(2)} TL</p>
                            </div>
                        `)
                        .join('<hr>')}
                </div>
                <div class="tip-total">
                    <h4>Toplam Bahşiş: ${totalTip.toFixed(2)} TL</h4>
                </div>
            `;

            const tableTotalElement = document.getElementById('table-total-amount');
            tableTotalElement.textContent = `Masa Toplam: ${(tableTotal + totalTip).toFixed(2)} TL`; // Masa toplamına bahşişi de ekle
            document.querySelector('.table-total').classList.remove('hidden');
        });

    // "Sipariş Hazırlanıyor" butonu
    const prepareButton = document.getElementById('prepare-order');
    prepareButton.onclick = () => markTablePreparing(tableNumber);

    // "Ödeme Alındı" butonu
    const paymentButton = document.getElementById('payment-completed');
    paymentButton.onclick = () => processPayment(tableNumber);
}




// Masa için siparişi hazırlamaya başla
function markTablePreparing(tableNumber) {
    const tableElement = document.querySelector(`.table[data-table="${tableNumber}"]`);
    if (tableElement) {
        tableElement.classList.remove('blinking'); // Yanıp sönmeyi durdur
        tableElement.classList.add('new-order'); // Kırmızıya dön
    }

    alert(`Masa ${tableNumber} için sipariş hazırlanıyor!`);
}
// Admin panelini siparişleri güncelleyerek yeniden yükleme
function updateAdminPanel() {
    db.collection('orders')
        .orderBy('timestamp', 'asc')
        .get()
        .then(snapshot => {
            snapshot.forEach(change => {
                const order = change.data();
                const tableNumber = String(order.table_number);

                // Sipariş detaylarını yeniden yükle
                if (tableOrders[tableNumber]) {
                    tableOrders[tableNumber] = snapshot.docs.map(doc => doc.data());
                }
            });
            console.log('Admin paneli güncellendi!');
        })
        .catch(error => console.error('Admin paneli güncellenemedi:', error));
}



   // Ödeme alındı: Masayı temizle, siparişleri sil, ciroya yalnızca ürün fiyatını ekle
   function processPayment(tableNumber) {
    const tableElement = document.querySelector(`.table[data-table="${tableNumber}"]`);
    if (!tableElement) {
        alert("Hata: Masa bulunamadı!");
        return;
    }

    const orders = tableOrders[tableNumber];
    if (orders) {
        const totalRevenue = orders.reduce((sum, order) => sum + (order.price * order.quantity), 0);

        // Cironun güncellenmesi (isteğe bağlı)
        updateRevenue(totalRevenue);

        // Siparişleri Firestore'dan sil
        orders.forEach(order => {
            db.collection('orders').doc(order.id).delete().catch(err => {
                console.error(`Sipariş silinemedi: ${err}`);
            });
        });
    }

    // Masa temizliği
    delete tableOrders[tableNumber];
    tableElement.classList.remove('blinking', 'new-order');
    orderDetails.classList.add('hidden');

    alert(`Masa ${tableNumber} için ödeme alındı ve sipariş temizlendi.`);
}


    // Günlük, haftalık, aylık ve yıllık ciroyu güncelle
    function updateRevenue(totalRevenue) {
        const now = new Date();

        // Tarih formatlarını oluştur
        const dailyId = `daily-${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`;
        const weeklyId = `weekly-${now.getFullYear()}-W${getWeekNumber(now)}`;
        const monthlyId = `monthly-${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}`;
        const yearlyId = `yearly-${now.getFullYear()}`;

        // Her ciro belgesi için güncelleme işlemi
        const revenueTypes = [dailyId, weeklyId, monthlyId, yearlyId];
        revenueTypes.forEach(revenueId => {
            db.collection('revenue').doc(revenueId).set(
                {
                    total: firebase.firestore.FieldValue.increment(totalRevenue),
                },
                { merge: true }
            );
        });
    }

    // Haftanın kaçıncı haftası olduğunu hesapla
    function getWeekNumber(date) {
        const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
        const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
        return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
    }

    // Detayları kapatma
    closeOrderDetails.addEventListener('click', () => {
        orderDetails.classList.add('hidden');
    });
});
