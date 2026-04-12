// ─── PRODUCT DATA ─────────────────────────────────────────────────────────────
const products = [
    { id:1,  name:"Laptop Pro 15",        category:"laptop",      price:85000, desc:"Intel i7, 16GB RAM, 512GB SSD, Full HD Display",      img:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&q=80" },
    { id:2,  name:"MacBook Air M2",        category:"laptop",      price:95000, desc:"Apple M2 chip, 8GB RAM, 256GB SSD, Retina Display",    img:"https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=400&q=80" },
    { id:3,  name:"Dell XPS 13",           category:"laptop",      price:78000, desc:"Intel i5, 8GB RAM, 512GB SSD, InfinityEdge Display",   img:"https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=400&q=80" },
    { id:4,  name:"Sony WH-1000XM5",       category:"audio",       price:22000, desc:"Industry-leading noise cancellation, 30hr battery",    img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" },
    { id:5,  name:"Gaming Headset RGB",    category:"audio",       price:5000,  desc:"7.1 Surround Sound, noise-cancelling mic, LED RGB",    img:"https://images.unsplash.com/photo-1612444530582-fc66183b16f7?w=400&q=80" },
    { id:6,  name:"JBL Portable Speaker",  category:"audio",       price:4500,  desc:"360° sound, waterproof, 12hr battery, compact design", img:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80" },
    { id:7,  name:"Logitech MX Keys",      category:"peripherals", price:7500,  desc:"Wireless keyboard, smart backlight, multi-device",     img:"https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&q=80" },
    { id:8,  name:"Logitech MX Master 3S", category:"peripherals", price:9500,  desc:"Ergonomic wireless mouse, 8K DPI, MagSpeed scroll",    img:"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80" },
    { id:9,  name:"USB-C Hub 7-in-1",      category:"peripherals", price:2999,  desc:"HDMI 4K, USB 3.0, SD card, PD charging port",         img:"https://images.unsplash.com/photo-1625895197185-efcec01cffe0?w=400&q=80" },
    { id:10, name:"Samsung Galaxy S24",    category:"mobile",      price:74999, desc:"6.2\" AMOLED, Snapdragon 8 Gen 3, 50MP camera",       img:"https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80" },
    { id:11, name:"iPhone 15 Pro",         category:"mobile",      price:134900,desc:"A17 Pro chip, Titanium design, ProRes video, 5G",      img:"https://images.unsplash.com/photo-1695048133142-1a20484bce71?w=400&q=80" },
    { id:12, name:"OnePlus 12",            category:"mobile",      price:64999, desc:"Snapdragon 8 Gen 3, Hasselblad camera, 100W charging", img:"https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80" },
];

// ─── CART HELPERS ─────────────────────────────────────────────────────────────
function getCart() {
    try { return JSON.parse(localStorage.getItem('elite_cart')) || []; }
    catch { return []; }
}

function updateUI() {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cart-count').forEach(el => el.textContent = count);
}

// ─── ADD TO CART ──────────────────────────────────────────────────────────────
window.addToCart = function(id) {
    let cart = getCart();
    const product = products.find(p => p.id === id);
    const existing = cart.find(i => i.id === id);
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('elite_cart', JSON.stringify(cart));
    updateUI();
    showToast('Added to cart!');
};

// ─── RENDER PRODUCTS ──────────────────────────────────────────────────────────
function renderProducts(list, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    if (list.length === 0) { grid.innerHTML = ''; return; }
    grid.innerHTML = list.map(p => `
        <div class="product-card">
            <div class="product-img-wrap">
                <img src="${p.img}" alt="${p.name}" loading="lazy"/>
                <span class="product-badge">${p.category}</span>
            </div>
            <div class="product-body">
                <h3>${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-footer">
                    <span class="price">₹${p.price.toLocaleString()}</span>
                    <button class="add-btn" onclick="addToCart(${p.id})">
                        <i class="fas fa-cart-plus"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function showToast(msg) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.querySelector('span') ? t.querySelector('span').textContent = ' ' + msg : null;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2200);
}

// ─── INIT ─────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', updateUI);