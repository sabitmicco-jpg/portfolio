/**
 * Agroweb shop — product data, listing, detail page, cart and checkout.
 *
 * PRODUCTS is the single source of truth for the rice pages. Names, prices,
 * discounts, ratings and size options are copied from the original pages.
 *
 * Note: the original pages list sizes (5kg / 1kg / 10kg) but only ONE price.
 * Every size therefore uses that price until real per-size prices are added
 * to `variants` below — no prices were invented.
 *
 * The cart lives in localStorage ("agroweb-cart"). Checkout is a front-end
 * demo: it records the order in the browser; no payment is taken.
 */
(function () {
  'use strict';

  const IMG = 'images/rice/';
  const gallery = (slug, name) => [1, 2, 3, 4].map((n) => ({
    src: `${IMG}${slug}-${n}.svg`,
    alt: `${name} — ${['grain heap', 'bowl', 'jute sack', 'grain close-up'][n - 1]}`,
  }));

  const sizes = (price, note) => [
    { label: '5kg', note: note || '', price },
    { label: '1kg', note: '', price },
    { label: '10kg', note: '', price },
  ];

  const PRODUCTS = [
    { id: 'mapillai-samba', page: 'Rice1-detail.html', name: 'Mapillai Samba Rice', price: 120.00, was: 150.00, save: 20, listStars: 4, stars: 5, reviews: 10 },
    { id: 'idly',           page: 'Rice2-detail.html', name: 'Idly Rice',           price: 302.96, was: 378.70, save: 20, listStars: 4, stars: 5, reviews: 10 },
    { id: 'karuppukavuni',  page: 'Rice3-detail.html', name: 'Karuppukavuni Rice',  price: 494.71, was: 883.42, save: 44, listStars: 4, stars: 5, reviews: 10 },
    { id: 'red',            page: 'Rice4-detail.html', name: 'Red Rice',            price: 110.26, was: null,   save: 0,  listStars: 4, stars: 5, reviews: 10 },
    { id: 'thooyamalli',    page: 'Rice5-detail.html', name: 'Thooyamalli Rice',    price: 375.94, was: 469.93, save: 20, listStars: 4, stars: 5, reviews: 10 },
    { id: 'poongar',        page: 'Rice6-detail.html', name: 'Poongar Rice',        price: 357.04, was: 525.06, save: 32, listStars: 4, stars: 5, reviews: 10 },
  ].map((p) => ({
    ...p,
    category: 'Organic Rice',
    images: gallery(p.id, p.name),
    variants: sizes(p.price, p.save ? `${p.save}% Off` : ''),
  }));

  const FREE_DELIVERY_MIN = 599;
  const CART_KEY = 'agroweb-cart';
  const FALLBACK = 'images/placeholder.svg';

  // ── Helpers ────────────────────────────────────────────
  const $ = (s, r = document) => r.querySelector(s);
  const peso = (n) => '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const esc = (v) => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const starStr = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
  const byId = (id) => PRODUCTS.find((p) => p.id === id);

  // Graceful image fallback everywhere on these pages
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName === 'IMG' && !img.dataset.fallback) {
      img.dataset.fallback = '1';
      img.src = FALLBACK;
    }
  }, true);

  // ── Cart store ─────────────────────────────────────────
  const cart = {
    read() {
      try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch { return []; }
    },
    write(items) {
      try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch { /* storage blocked */ }
      renderCart();
    },
    add(productId, variant, qty) {
      const items = cart.read();
      const p = byId(productId);
      const v = p.variants.find((x) => x.label === variant) || p.variants[0];
      const line = items.find((i) => i.id === productId && i.variant === v.label);
      if (line) line.qty += qty;
      else items.push({ id: productId, variant: v.label, price: v.price, qty });
      cart.write(items);
    },
    setQty(index, qty) {
      const items = cart.read();
      if (!items[index]) return;
      items[index].qty = Math.max(1, qty);
      cart.write(items);
    },
    remove(index) {
      const items = cart.read();
      items.splice(index, 1);
      cart.write(items);
    },
    clear() { cart.write([]); },
    count() { return cart.read().reduce((n, i) => n + i.qty, 0); },
    subtotal() { return cart.read().reduce((n, i) => n + i.qty * i.price, 0); },
  };

  // ── Shared chrome: cart drawer + toast ─────────────────
  document.body.insertAdjacentHTML('beforeend', `
    <div class="ag-drawer-backdrop" data-cart-close></div>
    <aside class="ag-drawer" id="agDrawer" role="dialog" aria-modal="true" aria-labelledby="agDrawerTitle" aria-hidden="true">
      <div class="ag-drawer-head">
        <h2 id="agDrawerTitle">Your Cart</h2>
        <button type="button" class="ag-icon-btn" data-cart-close aria-label="Close cart">×</button>
      </div>
      <div class="ag-drawer-body" id="agDrawerBody"></div>
      <div class="ag-drawer-foot" id="agDrawerFoot"></div>
    </aside>
    <div class="ag-toast" id="agToast" role="status" aria-live="polite"><span id="agToastMsg"></span><button type="button" data-cart-open>View cart</button></div>`);

  const drawer = $('#agDrawer');
  let mode = 'cart'; // 'cart' | 'checkout' | 'done'
  let lastFocus = null;
  let lastOrder = null;

  function openCart(startMode) {
    mode = startMode || 'cart';
    lastFocus = document.activeElement;
    renderCart();
    document.body.classList.add('ag-cart-open');
    document.documentElement.classList.add('ag-lock');
    drawer.setAttribute('aria-hidden', 'false');
    $('[data-cart-close].ag-icon-btn').focus();
  }

  function closeCart() {
    document.body.classList.remove('ag-cart-open');
    document.documentElement.classList.remove('ag-lock');
    drawer.setAttribute('aria-hidden', 'true');
    if (mode === 'done') mode = 'cart';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); hideToast(); openCart(); }
    else if (e.target.closest('[data-cart-close]')) closeCart();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('ag-cart-open')) closeCart();
  });

  let toastTimer;
  function toast(msg) {
    $('#agToastMsg').textContent = msg;
    $('#agToast').classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3500);
  }
  function hideToast() { $('#agToast').classList.remove('show'); }

  function renderCart() {
    document.querySelectorAll('.ag-cart-count').forEach((el) => { el.textContent = cart.count(); });
    const body = $('#agDrawerBody');
    const foot = $('#agDrawerFoot');
    if (!body) return;
    const items = cart.read();
    const sub = cart.subtotal();
    const free = sub >= FREE_DELIVERY_MIN;

    if (mode === 'done') {
      $('#agDrawerTitle').textContent = 'Order Placed';
      body.innerHTML = `<div class="ag-empty"><p style="font-size:2.5rem;margin:0">✓</p>
        <p><strong>Thank you, ${esc(lastOrder.name)}!</strong></p>
        <p>Order <strong>${esc(lastOrder.no)}</strong> · ${lastOrder.count} item(s) · ${peso(lastOrder.total)}</p>
        <p>Payment: ${esc(lastOrder.payment)}</p>
        <p class="ag-demo-note">Demo store: the order is saved in this browser only and no payment was taken.</p></div>`;
      foot.innerHTML = '<button type="button" class="ag-btn ag-btn-primary ag-btn-block" data-cart-close>Continue Shopping</button>';
      return;
    }

    if (!items.length) {
      mode = 'cart';
      $('#agDrawerTitle').textContent = 'Your Cart';
      body.innerHTML = '<div class="ag-empty"><p>Your cart is empty.</p></div>';
      foot.innerHTML = '<a class="ag-btn ag-btn-outline ag-btn-block" href="Rice.html">Browse Organic Rice</a>';
      return;
    }

    const summary = `
      <div class="ag-sum"><span>Subtotal</span><span>${peso(sub)}</span></div>
      <div class="ag-sum"><span>Delivery</span><span>${free ? 'Free' : 'Calculated at delivery'}</span></div>
      ${free ? '' : `<p class="ag-demo-note">Add ${peso(FREE_DELIVERY_MIN - sub)} more for free delivery (orders above ${peso(FREE_DELIVERY_MIN)}).</p>`}
      <div class="ag-sum total"><span>Total</span><span>${peso(sub)}</span></div>`;

    if (mode === 'checkout') {
      $('#agDrawerTitle').textContent = 'Checkout';
      body.innerHTML = `
        <ul style="list-style:none;margin:0 0 1rem;padding:0">${items.map((i) => {
          const p = byId(i.id);
          return `<li class="ag-sum" style="padding:.35rem 0"><span>${esc(p.name)} (${esc(i.variant)}) × ${i.qty}</span><span>${peso(i.qty * i.price)}</span></li>`;
        }).join('')}</ul>
        <form class="ag-form" id="agCheckout" novalidate>
          <label>Full name <input name="name" required autocomplete="name" /></label>
          <label>Mobile number <input name="phone" required inputmode="tel" autocomplete="tel" /></label>
          <label>Delivery address <textarea name="address" rows="3" required autocomplete="street-address"></textarea></label>
          <label>Payment method
            <select name="payment"><option>Cash on Delivery</option></select>
          </label>
          <p class="ag-demo-note" id="agFormMsg" role="alert"></p>
        </form>`;
      foot.innerHTML = summary + `
        <button type="submit" form="agCheckout" class="ag-btn ag-btn-dark ag-btn-block">Place Order</button>
        <button type="button" class="ag-btn ag-btn-outline ag-btn-block" data-mode="cart">Back to Cart</button>`;
      $('#agCheckout').addEventListener('submit', placeOrder);
      return;
    }

    $('#agDrawerTitle').textContent = 'Your Cart';
    body.innerHTML = items.map((i, idx) => {
      const p = byId(i.id);
      return `<div class="ag-cart-item">
        <img src="${esc(p.images[0].src)}" alt="${esc(p.name)}" />
        <div>
          <h3>${esc(p.name)}</h3>
          <p>${esc(i.variant)} · ${peso(i.price)} each</p>
          <div class="ag-qty" style="margin-top:.4rem">
            <button type="button" data-line-dec="${idx}" aria-label="Decrease quantity" ${i.qty <= 1 ? 'disabled' : ''}>−</button>
            <input type="number" min="1" value="${i.qty}" data-line-qty="${idx}" aria-label="Quantity for ${esc(p.name)}" />
            <button type="button" data-line-inc="${idx}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="ag-cart-item-side"><strong>${peso(i.qty * i.price)}</strong><button type="button" class="ag-remove" data-line-remove="${idx}">Remove</button></div>
      </div>`;
    }).join('');
    foot.innerHTML = summary + '<button type="button" class="ag-btn ag-btn-dark ag-btn-block" data-mode="checkout">Proceed to Checkout</button>';
  }

  drawer.addEventListener('click', (e) => {
    const t = e.target;
    const items = cart.read();
    if (t.dataset.lineDec) cart.setQty(+t.dataset.lineDec, items[+t.dataset.lineDec].qty - 1);
    else if (t.dataset.lineInc) cart.setQty(+t.dataset.lineInc, items[+t.dataset.lineInc].qty + 1);
    else if (t.dataset.lineRemove) cart.remove(+t.dataset.lineRemove);
    else if (t.dataset.mode) { mode = t.dataset.mode; renderCart(); }
  });
  drawer.addEventListener('change', (e) => {
    if (e.target.dataset.lineQty) cart.setQty(+e.target.dataset.lineQty, parseInt(e.target.value, 10) || 1);
  });

  function placeOrder(e) {
    e.preventDefault();
    const f = e.target;
    const data = Object.fromEntries(new FormData(f));
    const missing = ['name', 'phone', 'address'].filter((k) => !String(data[k] || '').trim());
    if (missing.length) {
      $('#agFormMsg').textContent = 'Please fill in your name, mobile number and delivery address.';
      f.elements[missing[0]].focus();
      return;
    }
    lastOrder = {
      no: 'AGW-' + Date.now().toString().slice(-8),
      name: data.name.trim(),
      payment: data.payment,
      count: cart.count(),
      total: cart.subtotal(),
      items: cart.read(),
      date: new Date().toISOString(),
    };
    try {
      const orders = JSON.parse(localStorage.getItem('agroweb-orders') || '[]');
      orders.push({ ...lastOrder, phone: data.phone, address: data.address });
      localStorage.setItem('agroweb-orders', JSON.stringify(orders));
    } catch { /* storage blocked */ }
    mode = 'done';
    cart.clear();
  }

  // ── Product listing ────────────────────────────────────
  const list = $('#agProducts');
  if (list) {
    list.innerHTML = PRODUCTS.map((p) => `
      <a class="ag-product" href="${esc(p.page)}">
        <div class="ag-product-media"><img src="${esc(p.images[0].src)}" alt="${esc(p.images[0].alt)}" width="600" height="450" loading="lazy" /></div>
        <div class="ag-product-body">
          <h2>${esc(p.name)}</h2>
          <p class="ag-price">${peso(p.price)}</p>
          <div class="ag-stars" aria-label="Rated ${p.listStars} out of 5">${starStr(p.listStars)}</div>
          <span class="ag-btn ag-btn-primary ag-btn-block">View Product</span>
        </div>
      </a>`).join('');
  }

  // ── Product detail ─────────────────────────────────────
  const detail = $('[data-product]');
  if (detail) {
    const p = byId(detail.dataset.product);
    if (!p) return;
    document.title = `${p.name} - Agroweb`;
    let variant = p.variants[0];
    let qty = 1;

    detail.innerHTML = `
      <div class="ag-gallery">
        <div class="ag-gallery-main" id="agMain" role="button" tabindex="0" aria-label="Zoom image">
          <img id="agMainImg" src="${esc(p.images[0].src)}" alt="${esc(p.images[0].alt)}" width="600" height="450" />
          <span class="ag-zoom-hint">Click to zoom</span>
        </div>
        <div class="ag-thumbs" role="group" aria-label="Product images">
          ${p.images.map((im, i) => `<button type="button" class="ag-thumb" data-img="${i}" aria-pressed="${i === 0}" aria-label="Show image ${i + 1}: ${esc(im.alt)}"><img src="${esc(im.src)}" alt="" width="150" height="150" /></button>`).join('')}
        </div>
      </div>
      <div class="ag-info">
        <h1>${esc(p.name)}</h1>
        <p class="ag-price"><span id="agUnitPrice">${peso(p.price)}</span>${p.was ? `<del>${peso(p.was)}</del>` : ''}${p.save ? `<span class="ag-save">SAVE ${p.save}%</span>` : ''}</p>
        <div class="ag-stars" aria-label="Rated ${p.stars} out of 5">${starStr(p.stars)}<small>(${p.reviews} reviews)</small></div>
        <p class="ag-note">🚚 Free delivery for orders above ${peso(FREE_DELIVERY_MIN).replace('.00', '')}</p>

        <span class="ag-label" id="agSizeLabel">Quantity</span>
        <div class="ag-variants" role="radiogroup" aria-labelledby="agSizeLabel">
          ${p.variants.map((v, i) => `<button type="button" class="ag-variant" role="radio" aria-checked="${i === 0}" data-variant="${esc(v.label)}">${esc(v.label)}${v.note ? ` - ${esc(v.note)}` : ''}</button>`).join('')}
        </div>

        <div class="ag-buy-row">
          <div class="ag-qty">
            <button type="button" id="agDec" aria-label="Decrease quantity" disabled>−</button>
            <input type="number" id="quantity" min="1" value="1" aria-label="Quantity" />
            <button type="button" id="agInc" aria-label="Increase quantity">+</button>
          </div>
          <button type="button" class="ag-btn ag-btn-primary" id="agAdd">ADD TO CART</button>
        </div>
        <p class="ag-line-total">Total: <strong id="agLineTotal">${peso(p.price)}</strong></p>
        <button type="button" class="ag-btn ag-btn-dark ag-btn-block ag-buy-now" id="agBuy">BUY IT NOW</button>

        <div class="ag-features">
          <div class="ag-feature"><img src="images/free-delivery.svg" alt="" />Free Delivery</div>
          <div class="ag-feature"><img src="images/secured-payment.svg" alt="" />Secure Payment</div>
          <div class="ag-feature"><img src="images/organic-badge.svg" alt="" />100% Organic</div>
        </div>
      </div>`;

    const crumb = $('#agCrumbName');
    if (crumb) crumb.textContent = p.name;

    const main = $('#agMain');
    const mainImg = $('#agMainImg');
    const qtyInput = $('#quantity');

    detail.querySelectorAll('.ag-thumb').forEach((b) => b.addEventListener('click', () => {
      const im = p.images[+b.dataset.img];
      mainImg.src = im.src;
      mainImg.alt = im.alt;
      main.classList.remove('is-zoomed');
      detail.querySelectorAll('.ag-thumb').forEach((x) => x.setAttribute('aria-pressed', x === b));
    }));

    // Click/Enter to zoom; zoom follows the pointer
    const toggleZoom = () => {
      main.classList.toggle('is-zoomed');
      if (!main.classList.contains('is-zoomed')) mainImg.style.transformOrigin = 'center';
    };
    main.addEventListener('click', toggleZoom);
    main.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleZoom(); } });
    main.addEventListener('mousemove', (e) => {
      if (!main.classList.contains('is-zoomed')) return;
      const r = main.getBoundingClientRect();
      mainImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    });
    main.addEventListener('mouseleave', () => { main.classList.remove('is-zoomed'); mainImg.style.transformOrigin = 'center'; });

    const update = () => {
      qtyInput.value = qty;
      $('#agDec').disabled = qty <= 1;
      $('#agUnitPrice').textContent = peso(variant.price);
      $('#agLineTotal').textContent = peso(variant.price * qty);
    };

    detail.querySelectorAll('.ag-variant').forEach((b) => b.addEventListener('click', () => {
      variant = p.variants.find((v) => v.label === b.dataset.variant);
      detail.querySelectorAll('.ag-variant').forEach((x) => x.setAttribute('aria-checked', x === b));
      update();
    }));

    $('#agDec').addEventListener('click', () => { qty = Math.max(1, qty - 1); update(); });
    $('#agInc').addEventListener('click', () => { qty += 1; update(); });
    qtyInput.addEventListener('change', () => { qty = Math.max(1, parseInt(qtyInput.value, 10) || 1); update(); });

    $('#agAdd').addEventListener('click', () => {
      cart.add(p.id, variant.label, qty);
      toast(`Added ${qty} × ${p.name} (${variant.label}) to cart`);
    });
    $('#agBuy').addEventListener('click', () => {
      cart.add(p.id, variant.label, qty);
      openCart('checkout');
    });
  }

  renderCart();

  // Expose for testing / other pages
  window.Agroweb = { PRODUCTS, cart };
})();
