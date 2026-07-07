async function loadCart() {
  const cart = await fetchJSON('/api/cart');
  const itemsEl = document.getElementById('cart-items');
  const summaryEl = document.getElementById('cart-summary');

  if (!cart.items.length) {
    itemsEl.innerHTML = `<div class="empty-cart"><p>Your bag is empty.</p><a class="button primary" href="/#shop-all">Continue shopping</a></div>`;
    summaryEl.innerHTML = '';
    return;
  }

  itemsEl.innerHTML = cart.items
    .map(
      (item) => `
    <div class="cart-item" data-item-id="${item.id}">
      <img src="${item.product.image}" alt="${item.product.name}" />
      <div class="cart-item-info">
        <h3><a href="/product/${item.product.slug}">${item.product.name}</a></h3>
        <p class="meta">Color: ${item.product.color} · Size: ${item.size}</p>
        <div class="qty-control">
          <button type="button" data-action="decrement">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="increment">+</button>
        </div>
        <span class="remove-link" data-action="remove">Remove</span>
      </div>
      <div class="cart-item-total">${formatPrice(item.product.price * item.quantity)}</div>
    </div>
  `
    )
    .join('');

  summaryEl.innerHTML = `
    <div class="cart-summary">
      <span>Subtotal</span>
      <span class="amount">${formatPrice(cart.subtotal)}</span>
    </div>
    <a class="button primary block checkout-btn" href="#">Checkout</a>
  `;

  itemsEl.querySelectorAll('.cart-item').forEach((row) => {
    const itemId = row.dataset.itemId;
    const item = cart.items.find((i) => i.id === itemId);

    row.querySelector('[data-action="increment"]').addEventListener('click', () =>
      updateQuantity(itemId, item.quantity + 1)
    );
    row.querySelector('[data-action="decrement"]').addEventListener('click', () =>
      updateQuantity(itemId, item.quantity - 1)
    );
    row.querySelector('[data-action="remove"]').addEventListener('click', () => updateQuantity(itemId, 0));
  });
}

async function updateQuantity(itemId, quantity) {
  await fetchJSON(`/api/cart/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
  await loadCart();
  await refreshCartBadge();
}

loadCart();
