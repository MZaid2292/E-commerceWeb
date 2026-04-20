// Home page logic
let allProducts = [];
let filteredProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
  // Load products on page load
  await loadProducts();

  // Search button
  document.getElementById('searchBtn').addEventListener('click', handleSearch);

  // Clear search button
  document.getElementById('clearSearchBtn').addEventListener('click', clearSearch);

  // Filter button
  document.getElementById('filterBtn').addEventListener('click', handleFilter);

  // Enter key in search input
  document.getElementById('searchInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  });

  // Real-time search as user types (debounced)
  let searchTimeout;
  document.getElementById('searchInput').addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      if (e.target.value.trim()) {
        handleSearch();
      } else {
        clearSearch();
      }
    }, 300); // 300ms delay
  });

  // Category filter change
  document.getElementById('categoryFilter').addEventListener('change', handleFilter);

  // Sort filter change
  document.getElementById('sortFilter').addEventListener('change', handleFilter);
});

async function loadProducts() {
  showSpinner();
  try {
    const response = await productsAPI.getAll();
    allProducts = response.data;
    filteredProducts = allProducts;
    renderProducts(filteredProducts);
  } catch (error) {
    alert('Error loading products: ' + error.message);
  }
  hideSpinner();
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  if (products.length === 0) {
    grid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem;">No products found</p>';
    return;
  }

  products.forEach(product => {
    const card = createProductCard(product);
    grid.appendChild(card);
  });
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  // Highlight search terms if there's an active search
  const searchQuery = document.getElementById('searchInput').value.trim().toLowerCase();
  let highlightedTitle = product.title;
  let highlightedDescription = product.description;

  if (searchQuery && searchQuery.length >= 2) {
    const regex = new RegExp(`(${searchQuery})`, 'gi');
    highlightedTitle = product.title.replace(regex, '<mark>$1</mark>');
    highlightedDescription = product.description.replace(regex, '<mark>$1</mark>');
  }

  card.innerHTML = `
    <img src="${product.image}" alt="${product.title}" class="product-image">
    <div class="product-info">
      <span class="product-category">${product.category}</span>
      <h3 class="product-title">${highlightedTitle}</h3>
      <p class="product-description">${highlightedDescription}</p>
      <p class="product-price">PKR ${product.price.toLocaleString()}</p>
      <div class="product-actions">
        <button class="btn btn-add-cart btn-small" data-id="${product._id}">Add to Cart</button>
        <button class="btn btn-favorite btn-small" data-id="${product._id}">❤️</button>
      </div>
    </div>
  `;

  // Click to view product details
  card.querySelector('.product-image').addEventListener('click', () => {
    window.location.href = `product.html?id=${product._id}`;
  });

  card.querySelector('.product-title').addEventListener('click', () => {
    window.location.href = `product.html?id=${product._id}`;
  });

  // Add to cart
  const addCartBtn = card.querySelector('.btn-add-cart');
  addCartBtn.addEventListener('click', () => handleAddToCart(product._id));

  // Add to favorites
  const favoriteBtn = card.querySelector('.btn-favorite');
  favoriteBtn.addEventListener('click', () => handleToggleFavorite(product._id, favoriteBtn));

  return card;
}

async function handleSearch() {
  const query = document.getElementById('searchInput').value.trim();

  if (!query) {
    clearSearch();
    return;
  }

  showSpinner();
  try {
    const response = await productsAPI.search(query);
    filteredProducts = response.data;
    renderProducts(filteredProducts);

    // Show clear button
    document.getElementById('clearSearchBtn').style.display = 'inline-block';

    // Update search results count
    updateSearchResults(query, filteredProducts.length);
  } catch (error) {
    console.error('Search error:', error);
    alert('Error searching products: ' + error.message);
    clearSearch();
  }
  hideSpinner();
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  filteredProducts = allProducts;
  renderProducts(filteredProducts);

  // Hide clear button
  document.getElementById('clearSearchBtn').style.display = 'none';

  // Clear search results message
  const resultsMessage = document.getElementById('searchResultsMessage');
  if (resultsMessage) {
    resultsMessage.remove();
  }
}

function updateSearchResults(query, count) {
  // Remove existing message
  const existingMessage = document.getElementById('searchResultsMessage');
  if (existingMessage) {
    existingMessage.remove();
  }

  // Create new message
  const message = document.createElement('p');
  message.id = 'searchResultsMessage';
  message.style.cssText = `
    grid-column: 1/-1;
    text-align: center;
    padding: 1rem;
    background: #f8f9fa;
    border-radius: 8px;
    margin-bottom: 1rem;
    font-weight: 500;
  `;

  if (count === 0) {
    message.textContent = `No products found for "${query}"`;
    message.style.color = '#dc3545';
  } else {
    message.textContent = `Found ${count} product${count === 1 ? '' : 's'} for "${query}"`;
    message.style.color = '#28a745';
  }

  const grid = document.getElementById('productsGrid');
  grid.insertBefore(message, grid.firstChild);
}

async function handleFilter() {
  const category = document.getElementById('categoryFilter').value;
  const sort = document.getElementById('sortFilter').value;
  const minPrice = document.getElementById('minPrice').value;
  const maxPrice = document.getElementById('maxPrice').value;

  showSpinner();
  try {
    const filters = {};
    if (category) filters.category = category;
    if (minPrice) filters.minPrice = minPrice;
    if (maxPrice) filters.maxPrice = maxPrice;
    if (sort) filters.sort = sort;

    const response = await productsAPI.getAll(filters);
    filteredProducts = response.data;
    renderProducts(filteredProducts);
  } catch (error) {
    alert('Error applying filters: ' + error.message);
  }
  hideSpinner();
}

async function handleAddToCart(productId) {
  if (!isLoggedIn()) {
    alert('Please login to add items to cart');
    window.location.href = 'login.html';
    return;
  }

  try {
    await cartAPI.addItem(productId, 1);
    alert('Product added to cart!');
    updateCartCount();
  } catch (error) {
    alert('Error adding to cart: ' + error.message);
  }
}

async function handleToggleFavorite(productId, button) {
  if (!isLoggedIn()) {
    alert('Please login to add favorites');
    window.location.href = 'login.html';
    return;
  }

  try {
    await favoritesAPI.toggle(productId);
    button.classList.toggle('active');
  } catch (error) {
    alert('Error toggling favorite: ' + error.message);
  }
}

function showSpinner() {
  document.getElementById('loadingSpinner').classList.remove('hidden');
}

function hideSpinner() {
  document.getElementById('loadingSpinner').classList.add('hidden');
}
