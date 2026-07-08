// URL'den masa numarasını al
function getTableNumberFromURL() {
    const params = new URLSearchParams(window.location.search); // URL'deki parametreleri al
    return params.get('masa'); // "masa" parametresini döndür
}

// Global masa numarası değişkeni
const tableNumberFromQR = getTableNumberFromURL();
console.log("QR'den gelen masa numarası:", tableNumberFromQR); // Kontrol için log ekle


// Firebase yapılandırması
const firebaseConfig = {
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
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const detailsSection = document.getElementById('details');
    const detailsTitle = document.getElementById('details-title');
    const detailsContent = document.getElementById('details-content');
    const backButton = document.getElementById('back-button');
    const cartSection = document.getElementById('cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    const clearCartButton = document.getElementById('clear-cart');
    
    const callStaffButton = document.getElementById('call-staff');
    const leaveTipButton = document.getElementById('leave-tip');

    let cart = [];

    // Menü verileri
    const menuData = {
        hot: [
            { name: 'Salep', price: 90 },
            { name: 'Sıcak çikolata', price: 100 },
            { name: 'Türk Kahvesi', price: 60, options: ["Sade", "Orta", "Şekerli"] },
            { name: 'Bardak Çay', price: 40 },
            { name: 'Fincan Çay', price: 60 },
            { name: 'Yeşil Çay', price: 60 },
            { name: 'Ihlamur', price: 75 },
            { name: 'Adaçayı', price: 75 },
            { name: 'Espresso', price: 75 },
            { name: 'Double Espresso', price: 90 },
            { name: 'Filtre Kahve', price: 90 },
            { name: 'Americano', price: 100 },
            { name: 'Latte', price: 125 },
            { name: 'Fındıklı Latte', price: 125 },
            { name: 'Vanilla Latte', price: 125 },
            { name: 'Flat white', price: 130 },
            { name: 'Cappucino', price: 90 },
            { name: 'Caramel Macchiato', price: 130 },
            { name: 'Mocha', price: 130 },
            { name: 'White Chocolate Mocha', price: 130 },
            { name: 'Irish Cream', price: 130 }
        ],
        cold: [
            { name: 'Su', price: 20 },
            { name: 'Soda', price: 50 },
            { name: 'Limonata', price: 120 },
            { name: 'Çilekli Limonata', price: 130 },
            { name: 'Churchill', price: 100 }  
        ],
        desserts: [
            { name: 'Marlenka', price: 185 },
            { name: 'Lotus Cheesecake', price: 185 },
            { name: 'Frambuazlı Cheesecake', price: 185 },
            { name: 'Limonlu Cheesecake', price: 185 },
            { name: 'San Sebastian Cheesecake', price: 200 }
        ],
        snacks: [
            { name: 'Cheddar ve Kaşarlı Baton Sandviç', price: 180 },
            { name: 'Dana Jambon ve Cheddarlı Baton Sandviç', price: 180 },
            { name: 'Kaşar ve Salamlı Baton Sandviç', price: 180 },
            { name: 'Pizza Tost', price: 180 }
        ],
        coollime: [
            { name: 'Blueberry Iced Tea', price: 150 },
            { name: 'Kavun Iced Tea', price: 150 },
            { name: 'Karadut Cool Lime', price: 150 },
            { name: 'Çilek Cool Lime', price: 150 }
        ],
        milkshake: [
            { name: 'Çilek', price: 160 },
            { name: 'Muz', price: 160 },
            { name: 'Çikolata', price: 160 },
            { name: 'Karamel', price: 160 },
            { name: 'Vanilya', price: 160 }
        ]
    };

    callStaffButton.addEventListener('click', () => {
        const tableNumber = tableNumberFromQR || prompt('Lütfen masa numaranızı girin:');
        if (!tableNumber) return;
    
        db.collection('staff_calls').add({
            table_number: tableNumber,
            timestamp: new Date().toISOString()
        })
        .then(() => {
            alert(`Görevli çağrıldı! Masa ${tableNumber}.`);
        })
        .catch(error => {
            console.error('Görevli çağrısı başarısız:', error);
        });
    });
    

// Bahşiş Bırak
leaveTipButton.addEventListener('click', () => {
    const tableNumber = tableNumberFromQR || prompt('Lütfen masa numaranızı girin:');
    if (!tableNumber) return;

    const tipAmount = prompt('Bahşiş miktarını girin:');
    if (!tipAmount || isNaN(tipAmount)) {
        alert('Geçerli bir miktar girin!');
        return;
    }

    db.collection('orders')
        .where('table_number', '==', tableNumber)
        .get()
        .then(snapshot => {
            if (snapshot.empty) {
                alert(`Masa ${tableNumber} için sipariş bulunamadı.`);
                return;
            }

            snapshot.forEach(doc => {
                const order = doc.data();
                const updatedTotal = order.total_price + parseFloat(tipAmount);

                // Firestore'da bahşiş ve toplam güncellemesi
                db.collection('orders').doc(doc.id).update({
                    total_price: updatedTotal,
                    tip: (order.tip || 0) + parseFloat(tipAmount)
                });
            });

            alert(`Bahşiş bırakıldı: ${tipAmount} TL. Masa ${tableNumber}.`);
        })
        .catch(error => {
            console.error('Bahşiş işlemi başarısız:', error);
        });
});




    // Menü öğelerine tıklama
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const category = item.getAttribute('data-category');
            const items = menuData[category];

            if (!items) {
                alert("Bu kategoriye ait ürün bulunamadı!");
                return;
            }

            // Detayları doldur
            detailsTitle.textContent = item.querySelector('h2').textContent;
            detailsContent.innerHTML = items.map(product => {
                if (product.options) {
                    return `
                        <div class="product">
                            <span>${product.name}</span>
                            <span>${product.price} TL </span>
                            <div class="options">
                                ${product.options.map(option => `
                                    <label>
                                        <input type="radio" name="${product.name}" value="${option}">
                                        ${option}
                                    </label>
                                `).join('')}
                            </div>
                            <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}" data-options="true">
                                Sepete Ekle
                            </button>
                        </div>`;
                } else {
                    return `
                        <div class="product">
                            <span>${product.name}</span>
                            <span>${product.price} TL</span>
                            <button class="add-to-cart" data-name="${product.name}" data-price="${product.price}">
                                Sepete Ekle
                            </button>
                        </div>`;
                }
            }).join('');

            detailsSection.classList.add('active');
            backButton.classList.add('active');
        });
    });

// Sepete ürün ekleme
detailsContent.addEventListener('click', event => {
    if (event.target.classList.contains('add-to-cart')) {
        const productName = event.target.getAttribute('data-name');
        const productPrice = parseInt(event.target.getAttribute('data-price'));
        const hasOptions = event.target.getAttribute('data-options') === "true";

        let selectedOption = "";
        if (hasOptions) {
            const optionElement = document.querySelector(`input[name="${productName}"]:checked`);
            if (!optionElement) {
                alert("Lütfen bir seçenek seçin!");
                return;
            }
            selectedOption = ` (${optionElement.value})`;
        }

       // Ürün zaten varsa miktar artır
       const existingItem = cart.find(item => item.name === productName + selectedOption);
       if (existingItem) {
           existingItem.quantity++; // ✅ Miktar artırıldı
       } else {
           cart.push({ name: productName + selectedOption, price: productPrice, quantity: 1 }); // ✅ Yeni ürün sepete eklendi
       }

       alert(`${productName} sepete eklendi!`);
       updateCart(); // ✅ Sepet güncellendi
   }
});

// Sepeti güncelleme
function updateCart() {
    cartItemsContainer.innerHTML = cart
        .map(
            (item, index) => `
                <div class="cart-item">
                    <div class="item-details">
                        <span>${item.name}</span>
                        <span>${item.price} TL</span>
                    </div>
                    <div class="item-quantity">
                        <button class="decrease-quantity" data-index="${index}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase-quantity" data-index="${index}">+</button>
                    </div>
                    <button class="remove-item" data-index="${index}">Sil</button>
                </div>`
        )
        .join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    totalPriceElement.textContent = `${total} TL`; // ✅ Toplam fiyat güncellendi

    if (cart.length > 0) {
        cartSection.classList.add('active');
        ensureOrderButtonExists(); // ✅ "Sipariş Ver" butonu kontrol edildi
    } else {
        cartSection.classList.remove('active');
    }
}

// Miktarı artır veya azalt
cartItemsContainer.addEventListener('click', event => {
    const index = parseInt(event.target.closest('button').getAttribute('data-index'));

    if (event.target.classList.contains('increase-quantity')) {
        cart[index].quantity++; // ✅ Miktar artırıldı
    } else if (event.target.classList.contains('decrease-quantity')) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--; // ✅ Miktar azaltıldı
        } else {
            cart.splice(index, 1); // ✅ Miktar sıfır olunca ürün kaldırıldı
        }
    } else if (event.target.classList.contains('remove-item')) {
        cart.splice(index, 1); // ✅ Ürün tamamen kaldırıldı
    }

    updateCart(); // ✅ Sepet güncellendi
});




// Sipariş Ver butonunu oluşturma
function ensureOrderButtonExists() {
    let orderButton = document.getElementById('submit-order');
    if (!orderButton) {
        orderButton = document.createElement('button');
        orderButton.textContent = 'Sipariş Ver';
        orderButton.id = 'submit-order';
        orderButton.style.backgroundColor = '#f44336'; // ✅ Buton rengi kırmızı yapıldı
        orderButton.style.color = 'white';
        orderButton.style.padding = '10px';
        orderButton.style.marginTop = '10px';
        cartSection.appendChild(orderButton);

        // Siparişi Firebase'e Kaydet
        orderButton.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Sepet boş, lütfen ürün ekleyin!');
                return;
            }
        
            const tableNumber = tableNumberFromQR || prompt('Lütfen masa numarasını girin:');
            const customerName = prompt('Lütfen isminizi girin:');
        
            const order = {
                table_number: tableNumber,
                customer_name: customerName,
                items: cart.map(item => ({
                    name: item.name,
                    price: item.price,
                    quantity: item.quantity
                })),
                total_price: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
                timestamp: new Date().toISOString(),
            };
        
            db.collection('orders')
                .add(order)
                .then(() => {
                    alert('Sipariş başarıyla kaydedildi.');
                    cart = [];
                    updateCart();
                })
                .catch(error => {
                    console.error('Sipariş kaydedilirken hata oluştu:', error);
                });
        });
    }
}

    // Sepeti temizleme
    clearCartButton.addEventListener('click', () => {
        cart = [];
        updateCart();
        alert('Sepet temizlendi!');
    });

    // Geri butonuna tıklama
    backButton.addEventListener('click', () => {
        detailsSection.classList.remove('active');
        backButton.classList.remove('active');
    });
});
