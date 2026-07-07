let allProducts = [];

function matchesQuery(product, query) {
  const haystack = `${product.name} ${product.category} ${product.color}`.toLowerCase();
  return haystack.includes(query);
}

function renderResults(query) {
  const q = query.trim().toLowerCase();
  const results = q ? allProducts.filter((p) => matchesQuery(p, q)) : allProducts;

  document.getElementById('search-empty').hidden = results.length > 0;
  renderGrid('search-grid', results);
}

function setupSearchInput() {
  const input = document.getElementById('search-input');
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get('q') || '';
  input.value = initialQuery;

  input.addEventListener('input', () => renderResults(input.value));
}

async function init() {
  allProducts = await fetchJSON('/api/products');
  setupSearchInput();
  renderResults(document.getElementById('search-input').value);
}

init();
