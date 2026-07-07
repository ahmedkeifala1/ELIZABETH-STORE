const slug = window.location.pathname.split('/').pop();
let selectedSize = null;

function renderProduct(product) {
  document.title = `${product.name} — Elizabeth`;
  document.getElementById('breadcrumb-category').textContent = product.category;

  const gallery = product.gallery.length ? product.gallery : [product.image];

  const main = document.getElementById('product-detail');
  main.innerHTML = `
    <div class="product-gallery">
      <img src="${gallery[0]}" alt="${product.name}" />
    </div>
    <div class="product-panel">
      <p class="eyebrow">${product.category} · ${product.color}</p>
      <h1>${product.name}</h1>
      <p class="tagline">${product.tagline}</p>
      <p class="price">${formatPrice(product.price)}</p>
      <p class="description">${product.description}</p>
      <p class="size-label">Select a size</p>
      <div class="size-grid" id="size-grid">
        ${product.sizes
          .map((size) => `<div class="size-option" data-size="${size}">${size}</div>`)
          .join('')}
      </div>
      <button class="button primary block" id="add-to-cart-btn">Add to bag</button>
      <p class="add-to-cart-msg" id="add-to-cart-msg"></p>
    </div>
  `;

  document.querySelectorAll('.size-option').forEach((el) => {
    el.addEventListener('click', () => {
      document.querySelectorAll('.size-option').forEach((s) => s.classList.remove('selected'));
      el.classList.add('selected');
      selectedSize = el.dataset.size;
      document.getElementById('add-to-cart-msg').textContent = '';
    });
  });

  document.getElementById('add-to-cart-btn').addEventListener('click', async () => {
    const msg = document.getElementById('add-to-cart-msg');
    if (!selectedSize) {
      msg.textContent = 'Please select a size.';
      return;
    }
    try {
      await fetchJSON('/api/cart', {
        method: 'POST',
        body: JSON.stringify({ productId: product.id, size: selectedSize, quantity: 1 }),
      });
      msg.textContent = 'Added to your bag.';
      refreshCartBadge();
    } catch (err) {
      msg.textContent = err.message;
    }
  });
}

async function init() {
  try {
    const product = await fetchJSON(`/api/products/${slug}`);
    renderProduct(product);
  } catch (err) {
    document.getElementById('product-detail').innerHTML = `<p>Sorry, we couldn't find that product.</p>`;
  }
}

init();
