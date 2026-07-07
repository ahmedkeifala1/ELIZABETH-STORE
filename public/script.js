async function init() {
  const products = await fetchJSON('/api/products');
  renderGrid('best-sellers-grid', products.filter((p) => p.isBestSeller));
  renderGrid('new-arrivals-grid', products.filter((p) => p.isNew));
  renderGrid('all-products-grid', products);
}

init();
