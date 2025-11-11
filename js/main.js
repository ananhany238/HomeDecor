document.addEventListener('DOMContentLoaded', function () {
    setUserUI();
    initProducts();
    initFilters();
    initSearch();
    setupLogout();
});

// USER UI
function setUserUI() {
    const userData = localStorage.getItem('Gleam&Gild_user');
    const username = localStorage.getItem('username');
    const userSection = document.querySelector('#user-section');

    if (userData || username) {
        const name = username || JSON.parse(userData)?.username || 'User';
        userSection.innerHTML = `
            <span class="me-2 fw-semibold">Hi, ${name}</span>
            <button id="logout" class="btn btn-danger btn-sm">Logout</button>
        `;
    } else {
        userSection.innerHTML = `
            <a href="login.html" class="btn btn-outline-dark me-2">Login</a>
            <a href="register.html" class="btn btn-dark">Register</a>
        `;
    }
}

function setupLogout() {
    document.addEventListener('click', e => {
        if (e.target.id === 'logout') {
            localStorage.removeItem('Gleam&Gild_user');
            localStorage.removeItem('username');
            window.location = 'login.html';
        }
    });
}

// PRODUCTS
const products = [
    { id: 1, name: "Venetian Gold Mirror", price: 250, category: "mirrors", img: "images/7154eGj401S._AC_SX679_.jpg" },
    { id: 2, name: "Rococo Wall Mirror", price: 300, category: "mirrors", img: "images/Ornate-Gold-Rococo-Console-Table-1-1-400x400.webp" },
    { id: 3, name: "Victorian Armchair", price: 450, category: "antiques", img: "images/hand-carved-armchair-classic-italian-designn-webp.webp" },
    { id: 4, name: "Marble Clock", price: 180, category: "antiques", img: "images/Picsart_22-03-18_16-18-29-367.webp" },
    { id: 5, name: "Crystal Chandelier", price: 600, category: "decor", img: "images/slim-candle-gold-plated-chandelier-1-900x901.webp" },
    { id: 6, name: "Brass Candle Holder", price: 90, category: "decor", img: "images/contemporary-5-arm-candle-style-glass-wall-light-1-900x900.webp" },
    { id: 7, name: "Beside Table Lamp", price: 190, category: "decor", img: "images/IMG_4814.jpg" },
    { id: 8, name: "Antique Vase", price: 120, category: "antiques", img: "images/61KhyMzhajL._AC_SX679_.jpg" },
    { id: 9, name: "Antique writing desk", price: 220, category: "decor", img: "images/M-5649-Antique-Victorian-Oak-Writing-Desk-Penderyn-Antiques-1.jpg" }
];

function initProducts(filter = 'all') {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(p => `
        <div class="col-md-4 mb-4 product-card" data-category="${p.category}">
            <div class="card h-100 text-center">
                <img src="${p.img}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                    <h5 class="card-title">${p.name}</h5>
                    <p class="card-text">$${p.price}</p>
                    <div class="d-flex justify-content-center gap-2">
                        <button class="btn btn-gold add-cart" data-id="${p.id}">Add to Cart</button>
                        <button class="btn btn-outline-secondary wishlist-btn" data-id="${p.id}">
                            <i class="far fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    setupProductButtons();
}

// FILTER
function initFilters() {
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', e => {
            buttons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            const filter = e.target.dataset.filter;
            initProducts(filter);
        });
    });
}

// SEARCH
function initSearch() {
    const input = document.getElementById('product-search');
    if (!input) return;
    input.addEventListener('input', e => {
        const term = e.target.value.toLowerCase();
        const grid = document.getElementById('products-grid');
        grid.querySelectorAll('.product-card').forEach(card => {
            const name = card.querySelector('.card-title').textContent.toLowerCase();
            card.style.display = name.includes(term) ? '' : 'none';
        });
    });
}

// BUTTON ACTIONS
function setupProductButtons() {
    const loggedIn = localStorage.getItem('Gleam&Gild_user') || localStorage.getItem('username');

    document.querySelectorAll('.add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!loggedIn) {
                window.location = 'register.html';
                return;
            }

            const productId = parseInt(btn.dataset.id);
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const cart = JSON.parse(localStorage.getItem('Gleam&Gild_cart') || '[]');
            const existing = cart.find(i => i.id === product.id);
            if (existing) existing.qty++;
            else cart.push({ ...product, qty: 1 });

            localStorage.setItem('Gleam&Gild_cart', JSON.stringify(cart));
            document.dispatchEvent(new Event('cartUpdated'));
            showAlert(`${product.name} added to cart`, 'success');
        });
    });

    document.querySelectorAll('.wishlist-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            if (!loggedIn) {
                window.location = 'register.html';
                return;
            }
            const icon = this.querySelector('i');
            if (icon.classList.contains('far')) {
                icon.classList.replace('far', 'fas');
                this.classList.add('active');
                showAlert('Added to wishlist', 'info');
            } else {
                icon.classList.replace('fas', 'far');
                this.classList.remove('active');
                showAlert('Removed from wishlist', 'warning');
            }
        });
    });
}

// ALERT
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    alertDiv.style.zIndex = '1055';
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);
    setTimeout(() => alertDiv.remove(), 2000);
}
