const GENDER_LABEL = { MEN: "Men's", WOMEN: "Women's" };

function renderMegaMenu(menu, products) {
  const gender = menu.dataset.gender;
  const genderProducts = products.filter((p) => p.gender === gender || p.gender === 'UNISEX');
  const categories = [...new Set(genderProducts.map((p) => p.category))].sort();
  const picks = genderProducts
    .filter((p) => p.isBestSeller || p.isNew)
    .slice(0, 4);
  const basePath = `/${gender.toLowerCase()}`;

  menu.innerHTML = `
    <div class="mega-col">
      <a class="mega-heading" href="${basePath}">Shop All</a>
      <a href="/new-arrivals">New Arrivals</a>
      <a href="/best-sellers">Best Sellers</a>
    </div>
    <div class="mega-col">
      <h4>${GENDER_LABEL[gender]} Shoes</h4>
      ${categories
        .map((cat) => `<a href="${basePath}?category=${encodeURIComponent(cat)}">${cat}</a>`)
        .join('')}
    </div>
    <div class="mega-col">
      <h4>Popular Picks</h4>
      ${picks.map((p) => `<a href="/product/${p.slug}">${p.name}</a>`).join('')}
    </div>
  `;
}

async function buildMegaMenus() {
  const menus = document.querySelectorAll('.mega-menu[data-gender]');
  if (!menus.length) return;
  const products = await fetchJSON('/api/products');
  menus.forEach((menu) => renderMegaMenu(menu, products));
}

function setupMegaMenuTriggers() {
  document.querySelectorAll('.nav-item.has-mega').forEach((item) => {
    let closeTimer;
    const open = () => {
      clearTimeout(closeTimer);
      item.classList.add('open');
    };
    const close = () => {
      closeTimer = setTimeout(() => item.classList.remove('open'), 150);
    };
    item.addEventListener('mouseenter', open);
    item.addEventListener('mouseleave', close);
  });
}

function syncMegaMenuOffset() {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;
  document.documentElement.style.setProperty('--topbar-h', `${topbar.offsetHeight}px`);
}

document.addEventListener('DOMContentLoaded', () => {
  syncMegaMenuOffset();
  window.addEventListener('resize', syncMegaMenuOffset);
  buildMegaMenus();
  setupMegaMenuTriggers();
});
