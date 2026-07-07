function formatPrice(amount) {
  return `$${Math.round(amount)}`;
}

async function fetchJSON(url, options) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

function renderProductCard(product) {
  const card = document.createElement('a');
  card.className = 'product-card';
  card.href = `/product/${product.slug}`;

  const badge = product.isNew ? 'New' : product.isBestSeller ? 'Best Seller' : '';

  card.innerHTML = `
    <div class="thumb">
      ${badge ? `<span class="badge">${badge}</span>` : ''}
      <img src="${product.image}" alt="${product.name}" loading="lazy" />
    </div>
    <div class="product-info">
      <h3>${product.name}</h3>
      <p class="color">${product.color}</p>
      <p class="price">${formatPrice(product.price)}</p>
    </div>
  `;

  return card;
}

function renderGrid(gridId, products) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = '';
  products.forEach((product) => grid.appendChild(renderProductCard(product)));
}

async function refreshCartBadge() {
  const badge = document.getElementById('bag-count');
  if (!badge) return;
  try {
    const cart = await fetchJSON('/api/cart');
    const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = count;
  } catch (err) {
    badge.textContent = '0';
  }
}

document.addEventListener('DOMContentLoaded', refreshCartBadge);
