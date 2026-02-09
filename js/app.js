// ===== STORE DATA & STATE =====
const PRODUCTS = [
    { id: 1, name: 'Premium Leather Sneakers', price: 185, icon: 'fa-shoe-prints', scarcity: 'Only 3 left', rating: 4.8 },
    { id: 2, name: 'Ankara Fabric Dress', price: 120, icon: 'fa-shirt', scarcity: 'Fast-selling', rating: 4.9 },
    { id: 3, name: 'Gold-Plated Bracelet Set', price: 95, icon: 'fa-ring', scarcity: 'Only 5 left', rating: 4.7 },
    { id: 4, name: 'Designer Handbag', price: 250, icon: 'fa-bag-shopping', scarcity: 'Only 7 left', rating: 4.6 },
    { id: 5, name: 'Stainless Steel Watch', price: 160, icon: 'fa-watch', scarcity: 'Fast-selling', rating: 4.8 },
    { id: 6, name: 'Natural Skincare Kit', price: 140, icon: 'fa-sun-plant-wilt', scarcity: 'Only 2 left', rating: 5.0 }
];

const CITIES = {
    'Greater Accra': ['Accra', 'Tema', 'Kasoa', 'Ashaiman'],
    'Ashanti': ['Kumasi', 'Obuasi', 'Tarkwa'],
    'Western': ['Takoradi', 'Sekondi', 'Cape Coast'],
    'Eastern': ['Koforidua', 'Akim Oda'],
    'Northern': ['Tamale', 'Bolgatanga'],
    'Central': ['Winneba', 'Dunkwa', 'Cape Coast']
};

let cart = [];
let wishlist = [];
const WHATSAPP_PHONE = '233551234567';

// Load data from localStorage
function loadFromStorage() {
    const savedCart = localStorage.getItem('ohemaa_cart');
    const savedWishlist = localStorage.getItem('ohemaa_wishlist');
    
    if (savedCart) cart = JSON.parse(savedCart);
    if (savedWishlist) wishlist = JSON.parse(savedWishlist);
}

// Save data to localStorage
function saveToStorage() {
    localStorage.setItem('ohemaa_cart', JSON.stringify(cart));
    localStorage.setItem('ohemaa_wishlist', JSON.stringify(wishlist));
}

// ===== PRODUCT MANAGEMENT =====
function renderProductGrid() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    grid.innerHTML = PRODUCTS.map(product => `
        <div class="product-card">
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                <span class="product-badge">${product.scarcity}</span>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₵ ${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                    <span style="margin-left: 0.5rem; color: var(--text-secondary);">(${product.rating})</span>
                </div>
                <div class="product-description">Premium quality, fast shipping nation-wide</div>
                <div class="product-actions">
                    <button class="btn-add-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn-wishlist ${wishlist.includes(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    cart.push({ id: product.id, name: product.name, price: product.price, quantity: 1 });
    saveToStorage();
    updateCartCount();
    showNotification(`✅ ${product.name} added to cart!`, 'success');
}

function removeFromCart(index) {
    const removed = cart.splice(index, 1);
    saveToStorage();
    updateCartCount();
    updateCheckoutModal();
    showNotification(`✅ ${removed[0].name} removed from cart`, 'success');
}

function updateCartCount() {
    const badge = document.getElementById('cartCount');
    const cartIcon = document.querySelector('[data-cart-count]');
    
    if (badge) badge.textContent = cart.length;
    if (cartIcon) cartIcon.textContent = cart.length;
}

function updateCartTotal() {
    const total = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
    const totalEl = document.getElementById('cartTotal');
    if (totalEl) totalEl.textContent = `₵ ${total.toFixed(2)}`;
    return total;
}

// ===== WISHLIST FUNCTIONS =====
function toggleWishlist(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    const index = wishlist.indexOf(productId);

    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`❤️ Removed from wishlist`, 'success');
    } else {
        wishlist.push(productId);
        showNotification(`❤️ Added to wishlist!`, 'success');
    }

    saveToStorage();
    renderProductGrid();
    updateWishlistCount();
}

function updateWishlistCount() {
    const badge = document.getElementById('wishlistCount');
    if (badge) badge.textContent = wishlist.length;
}

function openWishlist() {
    const modal = document.getElementById('wishlistModal');
    if (!modal) return;

    const wishlistItems = PRODUCTS.filter(p => wishlist.includes(p.id));
    const content = document.getElementById('wishlistContent');
    
    if (wishlistItems.length === 0) {
        content.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 2rem;">Your wishlist is empty</p>';
    } else {
        content.innerHTML = wishlistItems.map(product => `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 1rem; border-bottom: 1px solid var(--border-color);">
                <div style="flex: 1;">
                    <strong style="display: block; margin-bottom: 0.5rem;">${product.name}</strong>
                    <p style="color: var(--text-secondary); margin: 0; font-weight: 500;">₵ ${product.price.toFixed(2)}</p>
                </div>
                <button class="btn-add-cart" onclick="addToCart(${product.id}); closeWishlistModal();" style="margin-left: 1rem;">
                    Add to Cart
                </button>
            </div>
        `).join('');
    }

    modal.classList.add('active');
}

// ===== WHATSAPP ORDERING =====
function orderWhatsApp(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const message = encodeURIComponent(
        `Hello, I want to order the ${product.name} for ₵${product.price}. Is it available?`
    );
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${message}`, '_blank');
}

function openWhatsAppChat() {
    if (cart.length === 0) {
        showNotification('Add items to cart first!', 'error');
        return;
    }

    const cartItems = cart.map(item => `- ${item.name}: ₵${item.price}`).join('\n');
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const message = encodeURIComponent(
        `Hi! I'm interested in these items:\n\n${cartItems}\n\nTotal: ₵${total.toFixed(2)}\n\nAre these available?`
    );
    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${message}`, '_blank');
}

// ===== CHECKOUT MODAL =====
function openCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('active');
    updateCheckoutModal();
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.remove('active');
}

function updateCheckoutModal() {
    const cartList = document.getElementById('cartList');
    updateCartTotal();

    if (cart.length === 0) {
        cartList.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 1rem;">Your cart is empty</p>';
        return;
    }

    cartList.innerHTML = cart.map((item, index) => `
        <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.75rem 0;">
            <div style="flex: 1;">
                <strong style="display: block;">${item.name}</strong>
                <p style="color: var(--text-secondary); margin: 0.5rem 0 0;">₵ ${item.price.toFixed(2)}</p>
            </div>
            <button onclick="removeFromCart(${index})" style="background: var(--danger); color: white; border: none; padding: 0.5rem 1rem; border-radius: var(--radius-md); cursor: pointer; font-weight: 600; transition: var(--transition-fast);" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'">
                Remove
            </button>
        </div>
    `).join('');
}

function updateCities() {
    const region = document.getElementById('region').value;
    const citySelect = document.getElementById('city');
    citySelect.innerHTML = '<option value="">Select City</option>';

    if (region && CITIES[region]) {
        CITIES[region].forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            option.textContent = city;
            citySelect.appendChild(option);
        });
    }
}

function selectPayment(element, method) {
    document.querySelectorAll('.payment-option').forEach(el => {
        el.classList.remove('active');
    });
    element.classList.add('active');
    document.getElementById('selectedPayment').value = method;
}

function submitOrder(event) {
    event.preventDefault();

    if (cart.length === 0) {
        showNotification('Add items to cart first!', 'error');
        return;
    }

    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phone').value;
    const region = document.getElementById('region').value;
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const payment = document.getElementById('selectedPayment').value;

    const cartSummary = cart.map(item => `- ${item.name}: ₵${item.price}`).join('\n');
    const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

    const message = encodeURIComponent(
        `📦 NEW ORDER REQUEST\n\n` +
        `👤 Name: ${fullName}\n` +
        `📱 Phone: ${phone}\n` +
        `🏙️ Location: ${city}, ${region}\n` +
        `📍 Address: ${address}\n` +
        `💳 Payment: ${payment === 'mobile-money' ? 'Mobile Money' : 'Pay on Delivery'}\n\n` +
        `🛍️ ITEMS:\n${cartSummary}\n\n` +
        `💰 TOTAL: ₵${total}\n\n` +
        `Please confirm availability and delivery time.`
    );

    window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${message}`, '_blank');

    closeCheckoutModal();
    showNotification('✅ Order sent to WhatsApp!', 'success');
    
    setTimeout(() => {
        cart = [];
        saveToStorage();
        updateCartCount();
        document.getElementById('checkoutForm')?.reset();
    }, 500);
}

// ===== UTILITY FUNCTIONS =====
function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('active');
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: ${type === 'success' ? 'var(--success)' : 'var(--danger)'};
        color: white;
        padding: 16px 24px;
        border-radius: 6px;
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function updateStickyBar() {
    const stickyBar = document.getElementById('stickyBar');
    if (stickyBar) {
        if (window.innerWidth <= 768) {
            stickyBar.classList.add('mobile');
        } else {
            stickyBar.classList.remove('mobile');
        }
    }
}

// ===== SCROLL ANIMATIONS =====
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.product-card, .testimonial-card, .trust-block').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== REVIEWS/RATINGS MODAL =====
function openReviewModal(productId) {
    const modal = document.getElementById('reviewModal');
    if (!modal) return;

    const product = PRODUCTS.find(p => p.id === productId);
    document.getElementById('reviewProductName').textContent = product.name;
    document.getElementById('submitReview').onclick = () => submitReview(productId);
    modal.classList.add('active');
}

function submitReview(productId) {
    const rating = document.getElementById('reviewRating').value;
    const comment = document.getElementById('reviewComment').value;

    if (!rating || !comment) {
        showNotification('Please complete the review', 'error');
        return;
    }

    // Save review to localStorage
    const reviews = JSON.parse(localStorage.getItem('ohemaa_reviews') || '[]');
    reviews.push({ productId, rating, comment, date: new Date().toISOString() });
    localStorage.setItem('ohemaa_reviews', JSON.stringify(reviews));

    showNotification('✅ Review submitted!', 'success');
    closeReviewModal();
}

function closeReviewModal() {
    const modal = document.getElementById('reviewModal');
    if (modal) modal.classList.remove('active');
}

// ===== EVENT LISTENERS =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromStorage();
    renderProductGrid();
    updateCartCount();
    updateWishlistCount();
    updateStickyBar();
    observeElements();

    // Setup event listeners
    window.addEventListener('resize', updateStickyBar);

    // Close modals when clicking outside
    window.onclick = function(event) {
        const checkoutModal = document.getElementById('checkoutModal');
        const reviewModal = document.getElementById('reviewModal');
        const wishlistModal = document.getElementById('wishlistModal');

        if (event.target === checkoutModal && checkoutModal) {
            closeCheckoutModal();
        }
        if (event.target === reviewModal && reviewModal) {
            closeReviewModal();
        }
        if (event.target === wishlistModal && wishlistModal) {
            closeWishlistModal();
        }
    };
});

function closeWishlistModal() {
    const modal = document.getElementById('wishlistModal');
    if (modal) modal.classList.remove('active');
}

// ===== SEARCH FUNCTIONALITY =====
function filterProducts(searchTerm) {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const filtered = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filtered.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999;">No products found</p>';
        return;
    }

    grid.innerHTML = filtered.map(product => `
        <div class="product-card">
            <div class="product-image">
                <i class="fas ${product.icon}"></i>
                <span class="scarcity-badge">${product.scarcity}</span>
            </div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">₵ ${product.price.toFixed(2)}</div>
                <div class="product-rating">
                    ${'<i class="fas fa-star"></i>'.repeat(Math.floor(product.rating))}
                    <span style="color: #333;">${product.rating}</span>
                </div>
                <div class="product-actions">
                    <button class="btn-cart" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add
                    </button>
                    <button class="btn-whatsapp" onclick="orderWhatsApp(${product.id})">
                        <i class="fab fa-whatsapp"></i>
                    </button>
                    <button class="btn-wishlist ${wishlist.includes(product.id) ? 'active' : ''}" onclick="toggleWishlist(${product.id})" title="Add to Wishlist">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}
