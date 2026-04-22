// ===== PRODUCT DATA =====
const products = [
  {
    id: 1, category: 'standard',
    name: 'Standard Fly Ash Brick',
    emoji: '🧱',
    bg: 'linear-gradient(135deg, #E8D5B0, #C1440E22)',
    specs: 'Size: 230×110×75 mm | Strength: 7.5 N/mm² | Weight: ~3 kg',
    price: 5.5, oldPrice: 7, unit: 'per brick',
    badge: 'Best Seller',
    badgeColor: '#2ECC71'
  },
  {
    id: 2, category: 'standard',
    name: 'High Strength Brick (M10)',
    emoji: '💪',
    bg: 'linear-gradient(135deg, #F5ECD7, #8B2E0622)',
    specs: 'Size: 230×110×75 mm | Strength: 10 N/mm² | Weight: ~3.2 kg',
    price: 6.5, oldPrice: 8, unit: 'per brick',
    badge: 'Premium',
    badgeColor: '#C1440E'
  },
  {
    id: 3, category: 'hollow',
    name: 'Hollow Fly Ash Brick',
    emoji: '🏗️',
    bg: 'linear-gradient(135deg, #E8D5B0, #2C3E5022)',
    specs: 'Size: 400×200×200 mm | Strength: 5 N/mm² | Lightweight',
    price: 22, oldPrice: 28, unit: 'per brick',
    badge: 'Lightweight',
    badgeColor: '#3D5166'
  },
  {
    id: 4, category: 'hollow',
    name: 'Hollow Block 6 Inch',
    emoji: '🏢',
    bg: 'linear-gradient(135deg, #F5ECD7, #6B4C2A22)',
    specs: 'Size: 400×150×200 mm | Strength: 5 N/mm² | Good Insulation',
    price: 18, oldPrice: 24, unit: 'per brick',
    badge: 'Eco',
    badgeColor: '#27AE60'
  },
  {
    id: 5, category: 'paver',
    name: 'Paver Block (Interlocking)',
    emoji: '🛣️',
    bg: 'linear-gradient(135deg, #E8D5B0, #F59E0B22)',
    specs: 'Size: 200×100×60 mm | Strength: 35 N/mm² | Slip-resistant',
    price: 9, oldPrice: 12, unit: 'per piece',
    badge: 'Road Grade',
    badgeColor: '#F59E0B'
  },
  {
    id: 6, category: 'paver',
    name: 'Hexagonal Paver Block',
    emoji: '⬡',
    bg: 'linear-gradient(135deg, #F5ECD7, #C1440E22)',
    specs: 'Size: 150×150×60 mm | Strength: 30 N/mm² | Decorative',
    price: 11, oldPrice: 14, unit: 'per piece',
    badge: 'Decorative',
    badgeColor: '#8B5CF6'
  }
];

// ===== CART STATE =====
let cart = JSON.parse(localStorage.getItem('ashbrick_cart') || '[]');

// ===== RENDER PRODUCTS =====
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-img" style="background:${p.bg}">
        <span>${p.emoji}</span>
        <div class="product-badge" style="background:${p.badgeColor}">${p.badge}</div>
      </div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <p class="product-specs">${p.specs}</p>
        <div class="product-price">
          <span class="price-main">₹${p.price}</span>
          <span class="price-unit">${p.unit}</span>
          <span class="price-old">₹${p.oldPrice}</span>
        </div>
        <button class="add-to-cart" onclick="addToCart(${p.id})">
          🛒 Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(category);
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(c => c.id === productId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart();
  updateCartUI();
  showToast(`✅ ${product.name} added to cart!`);
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartUI();
}

function updateQty(productId, change) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += change;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
}

function clearCart() {
  cart = [];
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('ashbrick_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, c) => sum + c.qty, 0);
  document.getElementById('cartCount').textContent = count;

  const cartItems = document.getElementById('cartItems');
  const cartFooter = document.getElementById('cartFooter');

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty 🧱</p>';
    cartFooter.style.display = 'none';
    return;
  }

  cartFooter.style.display = 'block';
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);

  cartItems.innerHTML = cart.map(c => `
    <div class="cart-item">
      <div>
        <div class="cart-item-name">${c.name}</div>
        <div class="cart-item-detail">₹${c.price} × ${c.qty}</div>
      </div>
      <div class="cart-item-right">
        <button class="qty-btn" onclick="updateQty(${c.id}, -1)">−</button>
        <span style="font-weight:700;min-width:20px;text-align:center">${c.qty}</span>
        <button class="qty-btn" onclick="updateQty(${c.id}, 1)">+</button>
        <span class="cart-item-price">₹${(c.price * c.qty).toFixed(0)}</span>
      </div>
    </div>
  `).join('');

  document.getElementById('cartTotal').textContent = `₹${total.toFixed(0)}`;

  // Build WhatsApp message
  const msg = buildWhatsAppMessage();
  document.querySelector('.whatsapp-order').href = `https://wa.me/918059757377?text=${encodeURIComponent(msg)}`;
}

function buildWhatsAppMessage() {
  let msg = 'Hello AshBrick Pro! I want to place an order:\n\n';
  cart.forEach(c => {
    msg += `• ${c.name}: ${c.qty} units × ₹${c.price} = ₹${(c.price * c.qty).toFixed(0)}\n`;
  });
  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  msg += `\nTotal: ₹${total.toFixed(0)}\nPlease confirm availability and delivery.`;
  return msg;
}

function toggleCart() {
  const sidebar = document.getElementById('cartSidebar');
  const overlay = document.getElementById('cartOverlay');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
}

// ===== BRICK CALCULATOR =====
function calculateBricks() {
  const length = parseFloat(document.getElementById('wallLength').value);
  const height = parseFloat(document.getElementById('wallHeight').value);
  const thickness = document.getElementById('wallThick').value;
  const pricePerBrick = parseFloat(document.getElementById('brickType').value);
  const numWalls = parseInt(document.getElementById('numWalls').value) || 1;

  if (!length || !height || length <= 0 || height <= 0) {
    showToast('⚠️ Please enter valid dimensions!');
    return;
  }

  // Calculate bricks per sq ft
  let bricksPerSqFt = thickness === '4' ? 8 : 16;

  const totalArea = length * height * numWalls;
  const rawBricks = Math.ceil(totalArea * bricksPerSqFt);
  const wastage = Math.ceil(rawBricks * 0.05); // 5% wastage
  const totalBricks = rawBricks + wastage;
  const totalCost = totalBricks * pricePerBrick;

  // Bulk discount
  let discount = 0;
  if (totalBricks >= 5000) discount = 0.10;
  else if (totalBricks >= 2000) discount = 0.05;
  const discountAmt = Math.floor(totalCost * discount);
  const finalCost = totalCost - discountAmt;

  const resultHTML = `
    <div class="result-card">
      <h3>📊 Your Estimate</h3>
      <div class="result-item">
        <label>Total Wall Area</label>
        <value>${totalArea.toFixed(1)} sq ft</value>
      </div>
      <div class="result-item">
        <label>Bricks Required</label>
        <value>${rawBricks.toLocaleString()}</value>
      </div>
      <div class="result-item">
        <label>+ 5% Wastage</label>
        <value>${wastage.toLocaleString()}</value>
      </div>
      <div class="result-item">
        <label>Total Bricks</label>
        <value>${totalBricks.toLocaleString()}</value>
      </div>
      ${discount > 0 ? `
      <div class="result-item">
        <label>Bulk Discount (${discount * 100}%)</label>
        <value style="color:#2ECC71">−₹${discountAmt.toLocaleString()}</value>
      </div>` : ''}
      <div class="result-total">
        <div class="total-label">Estimated Cost</div>
        <div class="total-amount">₹${finalCost.toLocaleString()}</div>
        ${discount > 0 ? `<div style="font-size:0.8rem;opacity:0.8;margin-top:4px">Bulk discount applied! 🎉</div>` : ''}
      </div>
      <p style="font-size:0.75rem;color:#6B7280;margin-top:12px;text-align:center">
        *Estimate only. Final price may vary based on delivery location.
      </p>
    </div>
  `;

  document.getElementById('calcResult').innerHTML = resultHTML;
}

// ===== PINCODE CHECKER =====
const deliverablePincodes = [
  '251001', '251002', '251003', '251201', '251301', '251305',
  '110001', '110002', '110011', '201301', '201010', '247001',
  '247002', '248001', '248002', '122001', '121001', '131001'
];

function checkPincode() {
  const pin = document.getElementById('pincodeInput').value.trim();
  const result = document.getElementById('pincodeResult');

  if (pin.length !== 6 || !/^\d+$/.test(pin)) {
    result.textContent = '⚠️ Please enter a valid 6-digit pincode.';
    result.className = 'pincode-result fail';
    return;
  }

  if (deliverablePincodes.includes(pin)) {
    result.textContent = '✅ Delivery available! Free delivery on orders above 5,000 bricks.';
    result.className = 'pincode-result success';
  } else {
    result.textContent = '❌ Sorry, delivery not available in your area yet. Call us for bulk orders.';
    result.className = 'pincode-result fail';
  }
}

// Pincode on Enter key
document.getElementById('pincodeInput').addEventListener('keypress', function(e) {
  if (e.key === 'Enter') checkPincode();
});

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  showToast('✅ Enquiry submitted! We\'ll contact you within 24 hours.');
  e.target.reset();
}

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(26,26,46,0.99)';
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
  } else {
    navbar.style.background = 'rgba(26,26,46,0.97)';
    navbar.style.boxShadow = 'none';
  }
});

// ===== MOBILE MENU =====
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== SCROLL REVEAL =====
function revealOnScroll() {
  const elements = document.querySelectorAll('.why-card, .product-card, .testi-card');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}

// Init scroll reveal
document.querySelectorAll('.why-card, .product-card, .testi-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);

// ===== TOAST =====
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== INIT =====
renderProducts();
updateCartUI();
setTimeout(revealOnScroll, 300);
