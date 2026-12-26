const products = [
    {
        id: 1,
        name: "Эфиопия Иргачеффе",
        origin: "Эфиопия",
        category: "light",
        price: 890,
        rating: 4.9,
        description: "Изысканный кофе с цветочными нотами и яркой фруктовой кислотностью. Выращен на высоте 1900-2200м на родине кофе.",
        notes: ["Жасмин", "Бергамот", "Персик"],
        roast: "Светлая обжарка",
        weight: "250г"
    },
    {
        id: 2,
        name: "Колумбия Уила",
        origin: "Колумбия",
        category: "medium",
        price: 750,
        rating: 4.7,
        description: "Сбалансированный кофе с нотами карамели и красного яблока. Выращен в регионе Уила фермерами третьего поколения.",
        notes: ["Карамель", "Красное яблоко", "Орех"],
        roast: "Средняя обжарка",
        weight: "250г"
    },
    {
        id: 3,
        name: "Кения АА Ньери",
        origin: "Кения",
        category: "light",
        price: 980,
        rating: 4.8,
        description: "Яркий и насыщенный кофе с тонами чёрной смородины и томатной кислотностью. Один из лучших лотов сезона.",
        notes: ["Чёрная смородина", "Томат", "Грейпфрут"],
        roast: "Светлая обжарка",
        weight: "250г"
    },
    {
        id: 4,
        name: "Бразилия Сантос",
        origin: "Бразилия",
        category: "dark",
        price: 650,
        rating: 4.6,
        description: "Классический бразильский кофе с мягким телом, шоколадными нотами и низким уровнем кислотности. Идеален для эспрессо.",
        notes: ["Шоколад", "Фундук", "Карамель"],
        roast: "Тёмная обжарка",
        weight: "250г"
    },
    {
        id: 5,
        name: "Гватемала Антигуа",
        origin: "Гватемала",
        category: "medium",
        price: 820,
        rating: 4.7,
        description: "Элегантный кофе из вулканических почв Антигуа. Сложный вкус с нотами тёмного шоколада и специй.",
        notes: ["Тёмный шоколад", "Корица", "Слива"],
        roast: "Средняя обжарка",
        weight: "250г"
    },
    {
        id: 6,
        name: "Панама Гейша",
        origin: "Панама",
        category: "light",
        price: 2450,
        rating: 5.0,
        description: "Легендарный сорт Гейша из Бокете. Невероятно сложный и изысканный вкус с цветочными и тропическими нотами.",
        notes: ["Роза", "Манго", "Мёд"],
        roast: "Светлая обжарка",
        weight: "200г"
    }
];

let cart = [];
let currentCategory = 'all';
let searchQuery = '';
let checkoutStep = 1;
let checkoutData = { name: '', email: '', phone: '', address: '', delivery: 'courier' };

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    updateCartUI();
});

function setCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === category);
    });
    filterProducts();
}

function clearSearch() {
    document.getElementById('search-input').value = '';
    searchQuery = '';
    document.getElementById('clear-search').classList.add('hidden');
    filterProducts();
}

function resetFilters() {
    currentCategory = 'all';
    searchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('clear-search').classList.add('hidden');
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.category === 'all');
    });
    filterProducts();
}

function filterProducts() {
    searchQuery = document.getElementById('search-input').value.toLowerCase().trim();
    const clearBtn = document.getElementById('clear-search');
    clearBtn.classList.toggle('hidden', !searchQuery);

    const filtered = products.filter(p => {
        const matchesSearch = !searchQuery ||
            p.name.toLowerCase().includes(searchQuery) ||
            p.origin.toLowerCase().includes(searchQuery) ||
            p.notes.some(n => n.toLowerCase().includes(searchQuery));
        const matchesCategory = currentCategory === 'all' || p.category === currentCategory;
        return matchesSearch && matchesCategory;
    });

    renderProducts(filtered);
}

function renderProducts(items = products) {
    const grid = document.getElementById('products-grid');
    const emptyState = document.getElementById('empty-state');

    if (items.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = items.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="images/product-${product.id}.jpg" alt="${product.name}" class="product-photo">
                <span class="product-badge">${product.roast}</span>
                <button class="product-like" onclick="toggleLike(this)" aria-label="В избранное">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>
                    </svg>
                </button>
            </div>
            <div class="product-info">
                <div class="product-header">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">${product.rating}</div>
                </div>
                <div class="product-meta">${product.origin} · ${product.weight}</div>
                <div class="product-notes">
                    ${product.notes.map(n => `<span class="note-tag">${n}</span>`).join('')}
                </div>
                <div class="product-footer">
                    <div class="product-price">${product.price} <span>₽</span></div>
                    <div class="product-actions">
                        <button class="btn btn-secondary btn-sm" onclick="openProductModal(${product.id})">Подробнее</button>
                        <button class="btn btn-dark btn-sm" onclick="addToCart(${product.id})">+ В корзину</button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleLike(btn) {
    btn.classList.toggle('liked');
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showNotification(`${product.name} добавлен в корзину`);
}

function updateQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }

    updateCartUI();
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const cartCount = document.getElementById('cart-count');
    if (totalItems > 0) {
        cartCount.textContent = totalItems;
        cartCount.classList.remove('hidden');
    } else {
        cartCount.classList.add('hidden');
    }

    document.getElementById('cart-items-count').textContent = totalItems;

    const cartItemsEl = document.getElementById('cart-items');
    const cartFooter = document.getElementById('cart-footer');

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <p>Корзина пуста</p>
                <small>Добавьте любимый кофе</small>
            </div>
        `;
        cartFooter.classList.add('hidden');
    } else {
        cartItemsEl.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="images/product-${item.id}.jpg" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-meta">${item.weight} · ${item.roast}</div>
                    <div class="cart-item-controls">
                        <div class="quantity-controls">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        </div>
                        <span class="cart-item-price">${item.price * item.quantity} ₽</span>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Удалить">✕</button>
            </div>
        `).join('');

        cartFooter.classList.remove('hidden');
        document.getElementById('summary-count').textContent = totalItems;
        document.getElementById('summary-total').textContent = totalPrice + ' ₽';
        document.getElementById('summary-grand-total').textContent = totalPrice + ' ₽';
    }
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    const isOpen = sidebar.classList.contains('open');

    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
    } else {
        sidebar.classList.add('open');
        overlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    const modal = document.getElementById('product-modal');
    const content = document.getElementById('product-modal-content');

    content.innerHTML = `
        <div class="modal-image">
            <img src="images/product-${product.id}.jpg" alt="${product.name}" class="modal-photo">
            <button class="modal-close" onclick="closeProductModal(event, true)">✕</button>
        </div>
        <div class="modal-body">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:12px;">
                <div>
                    <h2 class="modal-title">${product.name}</h2>
                    <div class="modal-meta">${product.origin} · ${product.weight}</div>
                </div>
                <div class="modal-rating">${product.rating}</div>
            </div>
            <p class="modal-description">${product.description}</p>
            <div class="modal-details">
                <div class="detail-card">
                    <div class="detail-label">Обжарка</div>
                    <div class="detail-value">${product.roast}</div>
                </div>
                <div class="detail-card">
                    <div class="detail-label">Вес</div>
                    <div class="detail-value">${product.weight}</div>
                </div>
            </div>
            <div class="modal-notes">
                <div class="modal-notes-label">Вкусовые ноты</div>
                <div class="modal-notes-list">
                    ${product.notes.map(n => `<span class="modal-note">${n}</span>`).join('')}
                </div>
            </div>
            <div class="modal-footer">
                <div class="modal-price">${product.price} <span>₽</span></div>
                <button class="btn btn-dark" onclick="addToCart(${product.id}); closeProductModal(event, true);">
                    Добавить в корзину
                </button>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeProductModal(event, force = false) {
    if (force || event.target === document.getElementById('product-modal')) {
        document.getElementById('product-modal').classList.add('hidden');
        document.body.style.overflow = '';
    }
}

function openCheckout() {
    toggleCart();
    checkoutStep = 1;
    renderCheckout();
    document.getElementById('checkout-modal').classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeCheckout(event) {
    if (event && event.target !== document.getElementById('checkout-modal')) return;
    document.getElementById('checkout-modal').classList.add('hidden');
    document.body.style.overflow = '';
}

function renderCheckout() {
    const content = document.getElementById('checkout-content');
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (checkoutStep === 3) {
        content.innerHTML = `
            <div class="success-content">
                <div class="success-icon">✓</div>
                <h2 class="success-title">Заказ оформлен!</h2>
                <p class="success-text">Спасибо за ваш заказ. Мы уже начали его обработку.</p>
                <div class="success-order">
                    <p>Номер заказа: <strong>#${Math.floor(Math.random() * 90000) + 10000}</strong></p>
                    <p style="margin-top:4px;">Ожидайте доставку в течение 2-3 дней</p>
                </div>
            </div>
        `;
        setTimeout(() => {
            document.getElementById('checkout-modal').classList.add('hidden');
            document.body.style.overflow = '';
            cart = [];
            updateCartUI();
            showNotification('Заказ успешно оформлен!');
        }, 3000);
        return;
    }

    content.innerHTML = `
        <div class="checkout-header">
            <div style="display:flex;align-items:center;justify-content:space-between;">
                <h2>Оформление заказа</h2>
                <button class="close-btn" onclick="closeCheckout({target: document.getElementById('checkout-modal')})">✕</button>
            </div>
            <div class="checkout-progress">
                <div class="progress-bar ${checkoutStep >= 1 ? 'active' : ''}"></div>
                <div class="progress-bar ${checkoutStep >= 2 ? 'active' : ''}"></div>
            </div>
            <div class="progress-labels">
                <span>Контакты</span>
                <span>Подтверждение</span>
            </div>
        </div>
        <div class="checkout-body">
            ${checkoutStep === 1 ? `
                <div class="form-group">
                    <label>Имя</label>
                    <input type="text" id="checkout-name" placeholder="Ваше имя" value="${checkoutData.name}" oninput="checkoutData.name=this.value">
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" id="checkout-email" placeholder="email@example.com" value="${checkoutData.email}" oninput="checkoutData.email=this.value">
                </div>
                <div class="form-group">
                    <label>Телефон</label>
                    <input type="tel" id="checkout-phone" placeholder="+7 (999) 123-45-67" value="${checkoutData.phone}" oninput="checkoutData.phone=this.value">
                </div>
                <div class="form-group">
                    <label>Адрес доставки</label>
                    <input type="text" id="checkout-address" placeholder="Город, улица, дом, квартира" value="${checkoutData.address}" oninput="checkoutData.address=this.value">
                </div>
                <div class="form-group">
                    <label>Способ доставки</label>
                    <div class="delivery-options">
                        <button class="delivery-option ${checkoutData.delivery === 'courier' ? 'active' : ''}" onclick="setDelivery('courier')">
                            <div class="delivery-option-title">Курьер</div>
                            <div class="delivery-option-desc">2-3 дня</div>
                        </button>
                        <button class="delivery-option ${checkoutData.delivery === 'pickup' ? 'active' : ''}" onclick="setDelivery('pickup')">
                            <div class="delivery-option-title">Самовывоз</div>
                            <div class="delivery-option-desc">Завтра</div>
                        </button>
                    </div>
                </div>
                <button class="btn btn-dark btn-full" onclick="goToStep2()">Продолжить</button>
            ` : `
                <div class="checkout-summary">
                    ${cart.map(item => `
                        <div class="checkout-item">
                            <div class="checkout-item-left">
                                <img src="images/product-${item.id}.jpg" alt="${item.name}" class="checkout-thumb">
                                <div>
                                    <div style="font-size:14px;font-weight:600;">${item.name}</div>
                                    <div style="font-size:12px;color:rgba(74,44,42,0.6);">${item.quantity} × ${item.price} ₽</div>
                                </div>
                            </div>
                            <span style="font-weight:600;">${item.price * item.quantity} ₽</span>
                        </div>
                    `).join('')}
                    <div class="checkout-item" style="font-size:14px;color:rgba(74,44,42,0.6);">
                        <span>Доставка (${checkoutData.delivery === 'courier' ? 'Курьер' : 'Самовывоз'})</span>
                        <span class="text-green">Бесплатно</span>
                    </div>
                    <div class="checkout-total">
                        <span>Итого</span>
                        <span>${totalPrice} ₽</span>
                    </div>
                </div>
                <div class="checkout-buttons">
                    <button class="btn btn-secondary" onclick="checkoutStep=1; renderCheckout();">Назад</button>
                    <button class="btn btn-dark" onclick="checkoutStep=3; renderCheckout();">Подтвердить</button>
                </div>
            `}
        </div>
    `;
}

function setDelivery(type) {
    checkoutData.delivery = type;
    renderCheckout();
}

function goToStep2() {
    checkoutStep = 2;
    renderCheckout();
}

function showNotification(message) {
    const notif = document.getElementById('notification');
    const text = document.getElementById('notification-text');
    text.textContent = message;
    notif.classList.remove('hidden');

    setTimeout(() => {
        notif.classList.add('hidden');
    }, 2000);
}