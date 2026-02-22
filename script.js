const products = [
    {
        id: 1,
        name: "Minimalist Watch",
        price: 129.99,
        gradient: "linear-gradient(135deg, #6c5ce7, #a29bfe)"
    },
    {
        id: 2,
        name: "Wireless Headphones",
        price: 199.50,
        gradient: "linear-gradient(135deg, #00b894, #55efc4)"
    },
    {
        id: 3,
        name: "Premium Backpack",
        price: 85.00,
        gradient: "linear-gradient(135deg, #e17055, #fab1a0)"
    },
    {
        id: 4,
        name: "Smart Speaker",
        price: 49.99,
        gradient: "linear-gradient(135deg, #0984e3, #74b9ff)"
    },
    {
        id: 5,
        name: "Leather Wallet",
        price: 35.00,
        gradient: "linear-gradient(135deg, #d63031, #ff7675)"
    },
    {
        id: 6,
        name: "Designer Sunglasses",
        price: 150.00,
        gradient: "linear-gradient(135deg, #fdcb6e, #ffeaa7)"
    }
];
let cart = [];
const productsGrid = document.getElementById('products-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartIcon = document.getElementById('cart-icon');
const closeCartBtn = document.getElementById('close-cart');
const subtotalEl = document.getElementById('subtotal');
const taxEl = document.getElementById('tax');
const totalEl = document.getElementById('grand-total');
function init() {
    renderProducts();
    setupEventListeners();
}
function renderProducts() {
    productsGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image" style="background: ${product.gradient}"></div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">₹ ${product.price.toFixed(2)}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}
function toggleCart() {
    cartSidebar.classList.toggle('active');
    cartOverlay.classList.toggle('active');
}
function setupEventListeners() {
    cartIcon.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartOverlay.addEventListener('click', toggleCart);
}
window.addToCart = function (productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
    openCart();
};
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
}
function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalQty;
    renderCartItems();
    calculateTotals();
}
function renderCartItems() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center; padding: 2rem; color: #999;">Your cart is empty.</p>';
        return;
    }
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-img" style="background: ${item.gradient}"></div>
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-price">₹ ${item.price.toFixed(2)}</span>
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
                </div>
                <span class="remove-item" onclick="removeItem(${item.id})">Remove</span>
            </div>
        </div>
    `).join('');
}
window.changeQty = function (id, para) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity += para;
    if (item.quantity < 1) {
        removeItem(id);
    } else {
        updateCartUI();
    }
};
window.removeItem = function (id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
};
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    subtotalEl.innerText = `₹ ${subtotal.toFixed(2)}`;
    taxEl.innerText = `₹ ${tax.toFixed(2)}`;
    totalEl.innerText = `₹ ${total.toFixed(2)}`;
}
init();