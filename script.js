// Data Menu
const menuData = [
    { id: 1, name: "Nasi Goreng Kampung", price: 25000, description: "Nasi yang digoreng dengan bumbu rempah khas, telur, dan suwiran ayam. Pedasnya pas!", image: "nasi goreng kampung.jpg" },
    { id: 2, name: "Sate Ayam Madura", price: 35000, description: "Daging ayam pilihan dibakar dengan bumbu kacang spesial dan lontong hangat.", image: "sate ayam madura.jpg" },
    { id: 3, name: "Gudeg Jogja Komplit", price: 40000, description: "Nangka muda diolah dengan santan dan gula merah, disajikan dengan krecek dan telur.", image: "gudeg_jogja.jpg" },
    { id: 4, name: "Soto Betawi Daging", price: 38000, description: "Soto kaya rasa dengan santan dan susu, irisan daging sapi empuk, dan taburan emping.", image: "soto betawi daging.jpg" },
];

let shoppingChart = [];

// --- Fungsionalitas Umum ---

// Toggle Menu Navigasi (Responsif)
document.getElementById('menuToggle').addEventListener('click', function() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
});

// Tutup menu saat link di-klik (hanya untuk mobile)
document.querySelectorAll('#navMenu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            document.getElementById('navMenu').classList.remove('active');
        }
    });
});


// --- Fungsionalitas Menu ---

function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = ''; // Bersihkan konten lama

    menuData.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.dataset.id = item.id;

        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>${item.description}</p>
            <span class="price">Rp ${item.price.toLocaleString('id-ID')}</span>
            <button class="add-to-chart-btn btn" onclick="addToChart(${item.id})">+ Keranjang</button>
        `;
        menuGrid.appendChild(itemDiv);
    });
}
// Panggil saat halaman dimuat
document.addEventListener('DOMContentLoaded', renderMenu);


// --- Fungsionalitas Chart/Keranjang Belanja ---

const chartModal = document.getElementById('chartModal');
const openChartBtn = document.getElementById('openChartBtn');
const closeChartBtn = document.getElementById('closeChartBtn');
const chartItemsContainer = document.getElementById('chartItems');
const chartTotalSpan = document.getElementById('chartTotal');
const chartButtonText = document.querySelector('.chart-btn');
const checkoutBtn = document.getElementById('checkoutBtn');


// Buka Modal
openChartBtn.onclick = function() {
    chartModal.style.display = "block";
    renderChart();
}

// Tutup Modal
closeChartBtn.onclick = function() {
    chartModal.style.display = "none";
}

// Tutup saat klik di luar modal
window.onclick = function(event) {
    if (event.target == chartModal) {
        chartModal.style.display = "none";
    }
}

function updateChartSummary() {
    const totalItems = shoppingChart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = shoppingChart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    chartButtonText.innerHTML = `<i class="fas fa-shopping-cart"></i> Chart (${totalItems})`;
    chartTotalSpan.textContent = `Rp ${totalPrice.toLocaleString('id-ID')}`;

    // Aktifkan tombol checkout jika ada item
    checkoutBtn.disabled = shoppingChart.length === 0;
}

function addToChart(itemId) {
    const selectedItem = menuData.find(item => item.id === itemId);
    const existingItem = shoppingChart.find(item => item.id === itemId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        shoppingChart.push({ ...selectedItem, quantity: 1 });
    }
    
    updateChartSummary();
    if (chartModal.style.display === "block") {
        renderChart(); // Refresh jika modal terbuka
    }
    alert(`"${selectedItem.name}" ditambahkan ke keranjang!`);
}

function updateQuantity(itemId, change) {
    const itemIndex = shoppingChart.findIndex(item => item.id === itemId);

    if (itemIndex > -1) {
        const item = shoppingChart[itemIndex];
        item.quantity += change;

        if (item.quantity <= 0) {
            shoppingChart.splice(itemIndex, 1); // Hapus jika kuantitas 0 atau kurang
        }
        
        updateChartSummary();
        renderChart();
    }
}

function renderChart() {
    chartItemsContainer.innerHTML = '';
    
    if (shoppingChart.length === 0) {
        chartItemsContainer.innerHTML = '<p>Keranjang masih kosong.</p>';
        return;
    }

    shoppingChart.forEach(item => {
        const chartItemDiv = document.createElement('div');
        chartItemDiv.className = 'chart-item';
        
        chartItemDiv.innerHTML = `
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>Rp ${(item.price * item.quantity).toLocaleString('id-ID')}</p>
            </div>
            <div class="item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
        `;
        chartItemsContainer.appendChild(chartItemDiv);
    });
}

// Fungsionalitas Checkout
checkoutBtn.addEventListener('click', function() {
    if (shoppingChart.length > 0) {
        const total = shoppingChart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const orderList = shoppingChart.map(item => `${item.name} (${item.quantity}x)`).join(', ');
        
        // Simulasikan Checkout - Ganti dengan integrasi backend atau WhatsApp API
        alert(`Pesanan berhasil! Total: Rp ${total.toLocaleString('id-ID')}\nDetail Pesanan: ${orderList}\nKami akan segera menghubungi Anda untuk konfirmasi.`);
        
        // Kosongkan keranjang setelah checkout
        shoppingChart = [];
        updateChartSummary();
        chartModal.style.display = "none";
    }
});


// --- Fungsionalitas Contact Form ---

document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    // Dalam implementasi nyata, di sini Anda akan mengirim data ke server
    alert('Pesan Anda telah terkirim! Terima kasih telah menghubungi Resto Bang Alfred.');
    this.reset(); // Kosongkan form
});

// Panggil updateSummary saat halaman pertama kali dimuat
document.addEventListener('DOMContentLoaded', updateChartSummary);