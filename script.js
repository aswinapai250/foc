const products = [
    { id: 1, name: "Laptop Pro", price: 85000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400" },
    { id: 2, name: "Gaming Headset", price: 5000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400" },
    { id: 3, name: "MacBook Air M2", price: 95000, img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=500" },
    { id: 4, name: "Logitech Keyboard", price: 4500, img: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=500" },
    { id: 5, name: "Sony Headphones", price: 22000, img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 6, name: "Logitech MX Master 3S", price: 9500, img: "https://m.media-amazon.com/images/I/61ni3t1ryQL._AC_SL1500_.jpg" }
];

let cart = JSON.parse(localStorage.getItem("elite_cart")) || [];

function updateUI() {
    localStorage.setItem("elite_cart", JSON.stringify(cart));
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    if(document.getElementById("cart-count")) document.getElementById("cart-count").innerText = count;
    
    if(document.getElementById("cart-display")) renderCartPage();
}

// Render Products for index.html
if(document.getElementById("product-grid")) {
    document.getElementById("product-grid").innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}">
            <h3>${p.name}</h3>
            <p>₹${p.price.toLocaleString()}</p>
            <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
    `).join("");
}

window.addToCart = (id) => {
    const product = products.find(p => p.id === id);
    const inCart = cart.find(i => i.id === id);
    if(inCart) inCart.quantity++; else cart.push({...product, quantity: 1});
    
    const t = document.getElementById("toast");
    t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2000);
    updateUI();
};

window.changeQty = (id, delta) => {
    const item = cart.find(i => i.id === id);
    if(item) {
        item.quantity += delta;
        if(item.quantity <= 0) cart = cart.filter(i => i.id !== id);
    }
    updateUI();
};

function renderCartPage() {
    const display = document.getElementById("cart-display");
    const totalP = document.getElementById("final-price");
    let total = 0;

    if(cart.length === 0) {
        display.innerHTML = "<h3>Cart is empty!</h3>";
        totalP.innerText = "0";
        return;
    }

    display.innerHTML = cart.map(item => {
        total += (item.price * item.quantity);
        return `
            <div class="cart-item">
                <span>${item.name}</span>
                <div>
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    <span style="margin-left:20px">₹${(item.price * item.quantity).toLocaleString()}</span>
                </div>
            </div>
        `;
    }).join("");
    totalP.innerText = total.toLocaleString();
}

window.placeOrder = () => {
    if(cart.length === 0) return alert("Add items first!");
    alert("Success! Order placed.");
    cart = []; updateUI();
};

updateUI();