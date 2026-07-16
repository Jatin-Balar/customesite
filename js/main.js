/* ==========================================================================
   KIN — shared site behaviour
   ========================================================================== */

/* ---------- Cart (localStorage) ---------- */
const CART_KEY = "kin_cart_v1";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, color, size, qty = 1) {
  const cart = getCart();
  const existing = cart.find(l => l.id === productId && l.color === color && l.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, color, size, qty });
  }
  saveCart(cart);
}

function removeFromCart(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function updateCartQty(index, qty) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty = Math.max(1, qty);
  saveCart(cart);
}

function cartCount() {
  return getCart().reduce((sum, l) => sum + l.qty, 0);
}

function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach(el => {
    el.textContent = cartCount();
  });
}

/* ---------- Mobile drawer + search panel ---------- */
function initChrome() {
  const drawer = document.querySelector(".mobile-drawer");
  const scrim = document.querySelector(".drawer-scrim");
  const menuBtn = document.querySelector(".menu-toggle");
  const drawerClose = document.querySelector(".drawer-close");

  function openDrawer() {
    drawer?.classList.add("open");
    scrim?.classList.add("open");
  }
  function closeDrawer() {
    drawer?.classList.remove("open");
    scrim?.classList.remove("open");
  }
  menuBtn?.addEventListener("click", openDrawer);
  drawerClose?.addEventListener("click", closeDrawer);
  scrim?.addEventListener("click", closeDrawer);

  const searchPanel = document.querySelector(".search-panel");
  const searchToggle = document.querySelector("[data-search-toggle]");
  const searchClose = document.querySelector(".search-close");
  searchToggle?.addEventListener("click", () => {
    searchPanel?.classList.add("open");
    searchPanel?.querySelector("input")?.focus();
  });
  searchClose?.addEventListener("click", () => searchPanel?.classList.remove("open"));
  document.querySelector(".search-panel form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = e.target.querySelector("input").value.trim();
    if (q) window.location.href = "women.html?q=" + encodeURIComponent(q);
  });

  updateCartCount();
}

/* ---------- Hero slider ---------- */
function initHeroSlider() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const slides = hero.querySelectorAll(".hero-slide");
  const dots = hero.querySelectorAll(".hero-dots button");
  let index = 0;
  let timer;

  function show(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === index));
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  }
  function next() { show(index + 1); }
  function prev() { show(index - 1); }
  function restart() {
    clearInterval(timer);
    timer = setInterval(next, 5500);
  }

  dots.forEach((d, n) => d.addEventListener("click", () => { show(n); restart(); }));
  hero.querySelector(".hero-next")?.addEventListener("click", () => { next(); restart(); });
  hero.querySelector(".hero-prev")?.addEventListener("click", () => { prev(); restart(); });
  hero.addEventListener("mouseenter", () => clearInterval(timer));
  hero.addEventListener("mouseleave", restart);

  show(0);
  restart();
}

/* ---------- Featured product tabs ---------- */
function initTabs() {
  const tabbar = document.querySelector(".tabbar");
  if (!tabbar) return;
  const buttons = tabbar.querySelectorAll("button");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderFeatured(btn.dataset.tab);
    });
  });
}

function productCard(p) {
  const priceHtml = p.sale
    ? `<span class="was">${formatPrice(p.price)}</span><span class="now sale">${formatPrice(p.sale)}</span>`
    : `<span class="now">${formatPrice(p.price)}</span>`;
  const badge = p.tag ? `<span class="product-badge ${p.tag === 'SALE' ? 'sale' : ''}">${p.tag}</span>` : "";
  return `
    <article class="product-card">
      <a href="product.html?id=${p.id}" class="product-media">
        ${badge}
        <img class="img-1" src="${p.img}" alt="${p.name}" loading="lazy">
        <img class="img-2" src="${p.img2}" alt="" loading="lazy">
      </a>
      <button class="btn btn-solid quick-add" data-quick-add="${p.id}">Quick add</button>
      <div class="product-info">
        <a href="product.html?id=${p.id}">
          <span class="cat-tag">${p.cat} — ${p.type}</span>
          <h3>${p.name}</h3>
        </a>
        <div class="price-row">${priceHtml}</div>
      </div>
    </article>`;
}

function renderFeatured(tab) {
  const grid = document.querySelector("#featured-grid");
  if (!grid) return;
  let ids;
  if (tab === "new") ids = NEW_ARRIVAL_IDS;
  else if (tab === "sale") ids = SALE_IDS;
  else ids = BESTSELLER_IDS;
  const items = ids.map(id => findProduct(id)).filter(Boolean).slice(0, 8);
  grid.innerHTML = items.map(productCard).join("");
  attachQuickAdd(grid);
}

function attachQuickAdd(scope) {
  (scope || document).querySelectorAll("[data-quick-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = btn.dataset.quickAdd;
      const p = findProduct(id);
      addToCart(id, p.colors[0], p.sizes[Math.floor(p.sizes.length / 2)], 1);
      const original = btn.textContent;
      btn.textContent = "Added ✓";
      setTimeout(() => { btn.textContent = original; }, 1200);
    });
  });
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
  const form = document.querySelector(".newsletter form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.querySelector(".confirm")?.classList.add("show");
    form.reset();
  });
}

/* ---------- Category listing page (men / women / kids) ---------- */
function initCategoryPage(cat) {
  const grid = document.querySelector("#category-grid");
  if (!grid) return;

  const chipRow = document.querySelector(".chip-row");
  const sortSelect = document.querySelector(".sort-select");
  const loadMoreBtn = document.querySelector("#load-more");
  const resultCount = document.querySelector(".result-count");

  let activeType = "all";
  let sortBy = "featured";
  let visible = 8;

  function getFiltered() {
    let list = PRODUCTS.filter(p => p.cat === cat);
    if (activeType !== "all") list = list.filter(p => p.type === activeType);
    if (sortBy === "price-asc") list = [...list].sort((a, b) => (a.sale || a.price) - (b.sale || b.price));
    if (sortBy === "price-desc") list = [...list].sort((a, b) => (b.sale || b.price) - (a.sale || a.price));
    if (sortBy === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }

  function render() {
    const list = getFiltered();
    const shown = list.slice(0, visible);
    grid.innerHTML = shown.map(productCard).join("");
    attachQuickAdd(grid);
    if (resultCount) resultCount.textContent = `${shown.length} of ${list.length} items`;
    if (loadMoreBtn) loadMoreBtn.style.display = visible < list.length ? "inline-flex" : "none";
  }

  chipRow?.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    chipRow.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    activeType = chip.dataset.type;
    visible = 8;
    render();
  });

  sortSelect?.addEventListener("change", (e) => {
    sortBy = e.target.value;
    render();
  });

  loadMoreBtn?.addEventListener("click", () => {
    visible += 8;
    render();
  });

  render();
}

/* ---------- Product detail page ---------- */
function initProductPage() {
  const root = document.querySelector("#pdp-root");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const product = findProduct(params.get("id")) || PRODUCTS[0];
  let color = product.colors[0];
  let size = product.sizes[Math.floor(product.sizes.length / 2)];
  let qty = 1;
  let activeImg = product.img;

  document.title = `${product.name} — KIN`;

  const priceHtml = product.sale
    ? `<span class="was">${formatPrice(product.price)}</span><span class="now sale">${formatPrice(product.sale)}</span>`
    : `<span class="now">${formatPrice(product.price)}</span>`;

  root.innerHTML = `
    <p class="breadcrumb"><a href="index.html">Home</a> / <a href="${product.cat}.html">${capitalize(product.cat)}</a> / ${product.name}</p>
    <div class="pdp">
      <div class="pdp-gallery">
        <div class="pdp-gallery-main"><img id="pdp-main-img" src="${product.img}" alt="${product.name}"></div>
        <div class="pdp-thumbs">
          <button class="active" data-img="${product.img}"><img src="${product.img}" alt=""></button>
          <button data-img="${product.img2}"><img src="${product.img2}" alt=""></button>
        </div>
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${product.cat} — ${product.type}</p>
        <h1>${product.name}</h1>
        <div class="pdp-price">${priceHtml}</div>

        <div class="option-block">
          <div class="option-label"><span>Colour</span><span class="selected-val" id="selected-color">${color}</span></div>
          <div class="swatch-row" id="color-row">
            ${product.colors.map((c, i) => `<button class="swatch ${i === 0 ? 'active' : ''}" data-color="${c}">${c}</button>`).join("")}
          </div>
        </div>

        <div class="option-block">
          <div class="option-label"><span>Size</span><span class="selected-val" id="selected-size">${size}</span></div>
          <div class="swatch-row" id="size-row">
            ${product.sizes.map((s) => `<button class="swatch ${s === size ? 'active' : ''}" data-size="${s}">${s}</button>`).join("")}
          </div>
        </div>

        <div class="qty-row">
          <span class="option-label" style="margin:0;">Quantity</span>
          <div class="qty-control">
            <button id="qty-minus" aria-label="Decrease quantity">–</button>
            <span id="qty-val">1</span>
            <button id="qty-plus" aria-label="Increase quantity">+</button>
          </div>
        </div>

        <div class="pdp-actions">
          <button class="btn btn-solid btn-block" id="add-to-cart-btn">Add to cart — ${formatPrice(product.sale || product.price)}</button>
          <p class="added-msg" id="added-msg">Added to your cart ✓ — <a href="cart.html" style="text-decoration:underline;">view cart</a></p>
        </div>

        <div class="accordion">
          <div class="accordion-item open">
            <button data-acc>Description <span class="icon">+</span></button>
            <div class="accordion-body"><p>${product.desc}</p></div>
          </div>
          <div class="accordion-item">
            <button data-acc>Shipping &amp; returns <span class="icon">+</span></button>
            <div class="accordion-body"><p>Free shipping on orders over $75. Free returns and exchanges within 30 days of delivery.</p></div>
          </div>
          <div class="accordion-item">
            <button data-acc>Fabric &amp; care <span class="icon">+</span></button>
            <div class="accordion-body"><p>Machine wash cold with like colours. Tumble dry low or lay flat to preserve shape.</p></div>
          </div>
        </div>
      </div>
    </div>
  `;

  root.querySelector("#color-row").addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch");
    if (!btn) return;
    root.querySelectorAll("#color-row .swatch").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    color = btn.dataset.color;
    root.querySelector("#selected-color").textContent = color;
  });

  root.querySelector("#size-row").addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch");
    if (!btn) return;
    root.querySelectorAll("#size-row .swatch").forEach(s => s.classList.remove("active"));
    btn.classList.add("active");
    size = btn.dataset.size;
    root.querySelector("#selected-size").textContent = size;
  });

  root.querySelector("#qty-minus").addEventListener("click", () => {
    qty = Math.max(1, qty - 1);
    root.querySelector("#qty-val").textContent = qty;
  });
  root.querySelector("#qty-plus").addEventListener("click", () => {
    qty += 1;
    root.querySelector("#qty-val").textContent = qty;
  });

  root.querySelector(".pdp-thumbs").addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    root.querySelectorAll(".pdp-thumbs button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    root.querySelector("#pdp-main-img").src = btn.dataset.img;
  });

  root.querySelector("#add-to-cart-btn").addEventListener("click", () => {
    addToCart(product.id, color, size, qty);
    root.querySelector("#added-msg").classList.add("show");
  });

  root.querySelectorAll("[data-acc]").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".accordion-item").classList.toggle("open");
    });
  });

  // related products
  const relatedGrid = document.querySelector("#related-grid");
  if (relatedGrid) {
    const related = PRODUCTS.filter(p => p.cat === product.cat && p.id !== product.id).slice(0, 4);
    relatedGrid.innerHTML = related.map(productCard).join("");
    attachQuickAdd(relatedGrid);
  }
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

/* ---------- Cart page ---------- */
function initCartPage() {
  const root = document.querySelector("#cart-root");
  if (!root) return;

  function render() {
    const cart = getCart();
    if (cart.length === 0) {
      root.innerHTML = `
        <div class="empty-cart">
          <p class="eyebrow">Your cart</p>
          <h1 style="font-family:var(--font-display); font-size:32px; font-weight:500; margin-top:10px;">Your cart is empty</h1>
          <p>Looks like you haven't added anything yet.</p>
          <a href="index.html" class="btn btn-solid">Continue shopping</a>
        </div>`;
      return;
    }

    let subtotal = 0;
    const lines = cart.map((line, i) => {
      const p = findProduct(line.id);
      if (!p) return "";
      const unit = p.sale || p.price;
      subtotal += unit * line.qty;
      return `
        <div class="cart-line">
          <img src="${p.img}" alt="${p.name}">
          <div class="cart-line-info">
            <h3>${p.name}</h3>
            <div class="meta">${line.color} / ${line.size}</div>
            <div class="cart-line-actions">
              <div class="qty-control">
                <button data-dec="${i}" aria-label="Decrease quantity">–</button>
                <span>${line.qty}</span>
                <button data-inc="${i}" aria-label="Increase quantity">+</button>
              </div>
              <button class="cart-line-remove" data-remove="${i}">Remove</button>
            </div>
          </div>
          <div class="cart-line-price">${formatPrice(unit * line.qty)}</div>
        </div>`;
    }).join("");

    const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 8;
    const total = subtotal + shipping;

    root.innerHTML = `
      <div class="cart-layout">
        <div>
          <p class="eyebrow" style="margin-bottom:16px;">Your cart (${cartCount()} items)</p>
          ${lines}
        </div>
        <div class="cart-summary">
          <h2>Order summary</h2>
          <div class="summary-row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
          <div class="summary-row"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
          <div class="summary-row total"><span>Total</span><span>${formatPrice(total)}</span></div>
          <button class="btn btn-solid btn-block" style="margin-top:20px;" id="checkout-btn">Checkout</button>
          <p style="font-family:var(--font-mono); font-size:11px; color:var(--ink-faint); margin-top:14px;">This is a front-end demo — checkout is not connected to payment processing.</p>
        </div>
      </div>`;

    root.querySelectorAll("[data-inc]").forEach(btn => btn.addEventListener("click", () => {
      const i = +btn.dataset.inc;
      updateCartQty(i, getCart()[i].qty + 1);
      render();
    }));
    root.querySelectorAll("[data-dec]").forEach(btn => btn.addEventListener("click", () => {
      const i = +btn.dataset.dec;
      const current = getCart()[i].qty;
      if (current <= 1) return;
      updateCartQty(i, current - 1);
      render();
    }));
    root.querySelectorAll("[data-remove]").forEach(btn => btn.addEventListener("click", () => {
      removeFromCart(+btn.dataset.remove);
      render();
    }));
    root.querySelector("#checkout-btn")?.addEventListener("click", () => {
      alert("This is a demo store — checkout isn't connected to a payment processor.");
    });
  }

  render();
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  initHeroSlider();
  initTabs();
  initNewsletter();
  if (document.querySelector("#featured-grid")) renderFeatured("best");
  initProductPage();
  initCartPage();
});
