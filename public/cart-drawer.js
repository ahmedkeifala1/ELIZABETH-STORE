const FREE_SHIPPING_THRESHOLD = 75;

function buildCartDrawer() {
  const backdrop = document.createElement('div');
  backdrop.className = 'cart-drawer-backdrop';
  backdrop.id = 'cart-drawer-backdrop';
  backdrop.hidden = true;

  const drawer = document.createElement('aside');
  drawer.className = 'cart-drawer';
  drawer.id = 'cart-drawer';
  drawer.hidden = true;
  drawer.innerHTML = `
    <div class="cart-drawer-head">
      <div class="cart-drawer-head-top">
        <h2 id="cart-drawer-title">Cart (0)</h2>
        <button type="button" class="cart-drawer-close" id="cart-drawer-close" aria-label="Close cart">&times;</button>
      </div>
      <p class="cart-drawer-shipping" id="cart-drawer-shipping"></p>
      <div class="cart-drawer-progress"><div class="cart-drawer-progress-fill" id="cart-drawer-progress-fill"></div></div>
    </div>
    <div class="cart-drawer-body" id="cart-drawer-body"></div>
    <div class="cart-drawer-footer" id="cart-drawer-footer"></div>
  `;

  document.body.appendChild(backdrop);
  document.body.appendChild(drawer);
  return { backdrop, drawer };
}

function renderShippingProgress(subtotal) {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  document.getElementById('cart-drawer-progress-fill').style.width = `${pct}%`;
  document.getElementById('cart-drawer-shipping').innerHTML =
    remaining > 0
      ? `Spend <strong>${formatPrice(remaining)}</strong> more to earn free shipping!`
      : `<strong>You've earned free shipping!</strong>`;
}

function renderEmptyState() {
  document.getElementById('cart-drawer-body').innerHTML = `
    <div class="cart-drawer-empty">
      <p>Your cart is empty. Start shopping!</p>
      <div class="cart-drawer-shop-links">
        <a href="/women">Shop Women</a>
        <a href="/men">Shop Men</a>
        <a href="/best-sellers">Shop Best Sellers</a>
        <a href="/new-arrivals">Shop New Arrivals</a>
      </div>
    </div>
  `;
  document.getElementById('cart-drawer-footer').innerHTML = '';
}

function renderItems(cart) {
  const body = document.getElementById('cart-drawer-body');
  body.innerHTML = cart.items
    .map(
      (item) => `
    <div class="cart-drawer-item" data-item-id="${item.id}">
      <img src="${item.product.image}" alt="${item.product.name}" />
      <div class="cart-drawer-item-info">
        <h3><a href="/product/${item.product.slug}">${item.product.name}</a></h3>
        <p class="meta">${item.product.color} · Size ${item.size}</p>
        <div class="qty-control">
          <button type="button" data-action="decrement">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increment">+</button>
        </div>
        <span class="remove-link" data-action="remove">Remove</span>
      </div>
      <div class="cart-drawer-item-total">${formatPrice(item.product.price * item.quantity)}</div>
    </div>
  `
    )
    .join('');

  body.querySelectorAll('.cart-drawer-item').forEach((row) => {
    const itemId = row.dataset.itemId;
    const item = cart.items.find((i) => i.id === itemId);
    row.querySelector('[data-action="increment"]').addEventListener('click', () => updateDrawerQuantity(itemId, item.quantity + 1));
    row.querySelector('[data-action="decrement"]').addEventListener('click', () => updateDrawerQuantity(itemId, item.quantity - 1));
    row.querySelector('[data-action="remove"]').addEventListener('click', () => updateDrawerQuantity(itemId, 0));
  });

  document.getElementById('cart-drawer-footer').innerHTML = `
    <div class="cart-summary">
      <span>Subtotal</span>
      <span class="amount">${formatPrice(cart.subtotal)}</span>
    </div>
    <a class="button primary block checkout-btn" href="#">Checkout</a>
  `;
}

async function loadCartDrawer() {
  const cart = await fetchJSON('/api/cart');
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById('cart-drawer-title').textContent = `Cart (${count})`;
  renderShippingProgress(cart.subtotal);

  if (!cart.items.length) renderEmptyState();
  else renderItems(cart);
}

async function updateDrawerQuantity(itemId, quantity) {
  await fetchJSON(`/api/cart/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
  await loadCartDrawer();
  await refreshCartBadge();
}

function openCartDrawer(backdrop, drawer) {
  backdrop.hidden = false;
  drawer.hidden = false;
  requestAnimationFrame(() => drawer.classList.add('open'));
  loadCartDrawer();
}

function closeCartDrawer(backdrop, drawer) {
  drawer.classList.remove('open');
  setTimeout(() => {
    backdrop.hidden = true;
    drawer.hidden = true;
  }, 280);
}

function setupCartDrawer() {
  const { backdrop, drawer } = buildCartDrawer();
  const bagLink = document.querySelector('.icon-btn[href="/cart"]');
  if (!bagLink) return;

  bagLink.addEventListener('click', (e) => {
    e.preventDefault();
    openCartDrawer(backdrop, drawer);
  });

  drawer.querySelector('#cart-drawer-close').addEventListener('click', () => closeCartDrawer(backdrop, drawer));
  backdrop.addEventListener('click', () => closeCartDrawer(backdrop, drawer));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) closeCartDrawer(backdrop, drawer);
  });
}

document.addEventListener('DOMContentLoaded', setupCartDrawer);
