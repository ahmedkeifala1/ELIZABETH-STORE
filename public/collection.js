let allProducts = [];
const state = {
  sort: 'featured',
  genders: new Set(),
  categories: new Set(),
  genderToggle: null,
};

function applyFiltersAndSort() {
  let products = allProducts.slice();

  if (state.genders.size) {
    products = products.filter((p) => state.genders.has(p.gender));
  }
  if (state.genderToggle) {
    products = products.filter((p) => p.gender === state.genderToggle || p.gender === 'UNISEX');
  }
  if (state.categories.size) {
    products = products.filter((p) => state.categories.has(p.category));
  }

  switch (state.sort) {
    case 'price-asc':
      products.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      products.sort((a, b) => b.price - a.price);
      break;
    case 'newest':
      products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    default:
      products.sort((a, b) => (b.isBestSeller - a.isBestSeller) || (b.isNew - a.isNew));
  }

  document.getElementById('product-count').textContent = products.length;
  document.getElementById('empty-state').hidden = products.length > 0;
  renderGrid('collection-grid', products);
}

function buildCategoryFilters() {
  const container = document.getElementById('category-filters');
  const categories = [...new Set(allProducts.map((p) => p.category))].sort();
  container.innerHTML = categories
    .map(
      (cat) =>
        `<label><input type="checkbox" name="category" value="${cat}" ${
          state.categories.has(cat) ? 'checked' : ''
        } /> ${cat}</label>`
    )
    .join('');

  container.querySelectorAll('input[name="category"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) state.categories.add(input.value);
      else state.categories.delete(input.value);
      applyFiltersAndSort();
    });
  });
}

function setupFilterToggle() {
  const toggle = document.getElementById('filter-toggle');
  const panel = document.getElementById('filter-panel');
  const backdrop = document.getElementById('filter-backdrop');
  const closeBtn = document.getElementById('filter-close');

  const openPanel = () => {
    panel.hidden = false;
    backdrop.hidden = false;
  };
  const closePanel = () => {
    panel.hidden = true;
    backdrop.hidden = true;
  };

  toggle.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
  backdrop.addEventListener('click', closePanel);
  closeBtn.addEventListener('click', closePanel);

  document.querySelectorAll('input[name="gender"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (input.checked) state.genders.add(input.value);
      else state.genders.delete(input.value);
      applyFiltersAndSort();
    });
  });

  document.getElementById('clear-filters').addEventListener('click', () => {
    state.genders.clear();
    state.categories.clear();
    panel.querySelectorAll('input[type="checkbox"]').forEach((input) => (input.checked = false));
    applyFiltersAndSort();
  });
}

function setupGenderToggle() {
  const toggle = document.querySelector('.gender-toggle');
  if (!toggle) return;

  toggle.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const gender = btn.dataset.gender;
      const active = state.genderToggle === gender;
      state.genderToggle = active ? null : gender;
      toggle.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b === btn && !active));
      applyFiltersAndSort();
    });
  });
}

function setupSortMenu() {
  const toggle = document.getElementById('sort-toggle');
  const menu = document.getElementById('sort-menu');
  const label = document.getElementById('sort-label');

  toggle.addEventListener('click', () => {
    menu.hidden = !menu.hidden;
  });

  menu.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.sort = btn.dataset.sort;
      label.textContent = btn.textContent;
      menu.hidden = true;
      applyFiltersAndSort();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.sort-control')) menu.hidden = true;
  });
}

function applyInitialFilters() {
  // A dedicated collection page (e.g. /new-arrivals, /men) locks its scope
  // via <body data-preset="new|best-sellers|sale"> and/or data-gender="MEN|WOMEN".
  // /shop-all falls back to query params so links can deep-link into a
  // filtered view (e.g. homepage tiles, the nav mega menu).
  const preset = document.body.dataset.preset;
  const gender = document.body.dataset.gender;
  const params = new URLSearchParams(window.location.search);
  const filter = preset || params.get('filter');

  if (filter === 'new') allProducts = allProducts.filter((p) => p.isNew);
  else if (filter === 'best-sellers') allProducts = allProducts.filter((p) => p.isBestSeller);
  else if (filter === 'sale') allProducts = allProducts.filter((p) => p.isSale);

  if (gender) allProducts = allProducts.filter((p) => p.gender === gender || p.gender === 'UNISEX');

  const category = params.get('category');
  if (category) state.categories.add(category);
}

async function init() {
  allProducts = await fetchJSON('/api/products');
  applyInitialFilters();
  buildCategoryFilters();
  setupFilterToggle();
  setupGenderToggle();
  setupSortMenu();
  applyFiltersAndSort();
}

init();
