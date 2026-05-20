// ── AquaFlask Product Data ──
const PRODUCTS = [
  {
    id: 1,
    name: "The All New AquaFlask Bottle (18oz)",
    collection: "New Regular Flask 2025",
    price: "₱700",
    category: "regular",
    badge: "Bestseller",
    url: "https://aquaflask.com/product/the-all-new-aquaflask-bottle-18oz/",
    img: "The All New Aquaflask Bottle (18oz).png",
    features: ["18oz", "24H Cold", "8H Hot", "BPA Free"],
    colors: ["#2563eb","#16a34a","#dc2626","#7c3aed","#f59e0b","#0ea5e9","#1e293b","#f472b6"]
  },

  {
    id: 2,
    name: "The All New AquaFlask Bottle (32oz)",
    collection: "New Regular Flask 2025",
    price: "₱850",
    category: "regular",
    badge: "Popular",
    url: "https://aquaflask.com/product/the-all-new-aquaflask-bottle-32oz/",
    img: "The All New Aquaflask Bottle (32oz).png",
    features: ["32oz", "24H Cold", "8H Hot", "Powder Coat"],
    colors: ["#0ea5e9","#f59e0b","#16a34a","#1e293b","#dc2626","#7c3aed","#ec4899","#64748b"]
  },
  {
    id: 3,
    name: "The All New AquaFlask Bottle (40oz)",
    collection: "New Regular Flask 2025",
    price: "₱890",
    category: "regular",
    badge: null,
    url: "https://aquaflask.com/product/the-all-new-aquaflask-bottle-40oz/",
    img: "The All New AquaFlask Bottle (40oz).png",
    features: ["40oz", "24H Cold", "Leak-Proof", "Wide Mouth"],
    colors: ["#1e293b","#0ea5e9","#dc2626","#16a34a","#f59e0b","#7c3aed","#f472b6","#64748b"]
  },
  {
    id: 4,
    name: "The All New AquaFlask Bottle (22oz)",
    collection: "New Regular Flask 2025",
    price: "₱750",
    category: "regular",
    badge: "New",
    url: "https://aquaflask.com/product/the-all-new-aquaflask-bottle-22oz/",
    img: "The All New AquaFlask Bottle (22oz).png",
    features: ["22oz", "24H Cold", "8H Hot", "Slim Design"],
    colors: ["#f472b6","#a78bfa","#34d399","#f59e0b","#0ea5e9","#1e293b","#dc2626","#64748b"]
  },
  {
    id: 5,
    name: "Stellar 2025 (32oz)",
    collection: "Stellar Collection",
    price: "₱1,190",
    category: "stellar",
    badge: "Limited",
    url: "https://aquaflask.com/product/stellar-collection-32oz/",
    img: "Stellar 2025 (32oz).png",
    features: ["32oz", "Gradient Color", "24H Cold", "Premium Finish"],
    colors: ["#a855f7","#ec4899","#f59e0b","#06b6d4","#10b981","#f97316"]
  },
  {
    id: 6,
    name: "Stellar 2025 (40oz)",
    collection: "Stellar Collection",
    price: "₱1,290",
    category: "stellar",
    badge: "Limited",
    url: "https://aquaflask.com/product/stellar-collection-40oz/",
    img: "Stellar 2025 (40oz).png",
    features: ["40oz", "Gradient Color", "24H Cold", "Wide Mouth"],
    colors: ["#6366f1","#f43f5e","#84cc16","#0ea5e9","#f59e0b","#ec4899"]
  },
  {
    id: 7,
    name: "Stellar Mug 2025 (14oz)",
    collection: "Stellar Mugs",
    price: "₱990",
    category: "mug",
    badge: "New",
    url: "https://aquaflask.com/product/stellar-vacuum-insulated-mug-collection-14oz/",
    img: "Stellar Mug 2025 (14oz).png",
    features: ["14oz Mug", "Gradient Color", "8H Hot", "Handle"],
    colors: ["#a855f7","#f97316","#ec4899","#14b8a6","#f59e0b","#6366f1"]
  }
];

// ── State ──
let currentProduct = null;
let qty = 1;

// ── Render Products Grid ──
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-cat="${p.category}">
      <div class="product-img-wrap">
        ${p.badge ? `<div class="product-badge">${p.badge}</div>` : ''}
        <img src="${p.img}" alt="${p.name}" loading="lazy">
      </div>
      <div class="product-info">
        <div class="product-collection">${p.collection}</div>
        <div class="product-name"><a href="${p.url}" target="_blank" rel="noopener noreferrer">${p.name}</a></div>
        <div class="product-features">
          ${p.features.map(f => `<span class="feat-tag">${f}</span>`).join('')}
        </div>
        <div class="product-footer">
          <div class="product-price">${p.price}</div>
          <button class="buy-btn" onclick="openModal(${p.id})">Buy Now →</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── Filter Products ──
function filterProducts(cat, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderProducts(cat);
}

// ── Open Buy Modal ──
function openModal(id) {
  currentProduct = PRODUCTS.find(p => p.id === id);
  qty = 1;

  document.getElementById('modalName').textContent = currentProduct.name;
  document.getElementById('modalPrice').textContent = currentProduct.price;
  document.getElementById('qtyDisplay').textContent = qty;
  document.getElementById('modalBuyBtn').href = currentProduct.url;
  document.getElementById('modalViewBtn').href = currentProduct.url;

  // Render color swatches
  const swatches = document.getElementById('modalSwatches');
  swatches.innerHTML = currentProduct.colors.map((c, i) =>
    `<div class="swatch ${i === 0 ? 'selected' : ''}" style="background:${c}" onclick="selectSwatch(this)" title="${c}"></div>`
  ).join('');

  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ── Close Modal ──
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── Close Modal on Outside Click ──
function closeModalOutside(e) {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
}

// ── Select Color Swatch ──
function selectSwatch(el) {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
  el.classList.add('selected');
}

// ── Change Quantity ──
function changeQty(delta) {
  qty = Math.max(1, qty + delta);
  document.getElementById('qtyDisplay').textContent = qty;
}

// ── Toggle Mobile Nav ──
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ── Keyboard: Escape closes modal ──
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ── Init ──
renderProducts();
