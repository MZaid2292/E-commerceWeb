// Favorites page logic
document.addEventListener('DOMContentLoaded', () => {
  loadFavorites();
});

async function loadFavorites() {
  const loginPrompt = document.getElementById('loginPrompt');
  const noFavorites = document.getElementById('noFavorites');
  const favoritesGrid = document.getElementById('favoritesGrid');

  // Check if logged in
  if (!isLoggedIn()) {
    loginPrompt.classList.remove('hidden');
    noFavorites.classList.add('hidden');
    favoritesGrid.classList.add('hidden');
    return;
  }

  loginPrompt.classList.add('hidden');
  showSpinner();

  try {
    const response = await favoritesAPI.getAll();
    const favorites = response.data;

    if (favorites.length === 0) {
      noFavorites.classList.remove('hidden');
      favoritesGrid.classList.add('hidden');
    } else {
      noFavorites.classList.add('hidden');
      favoritesGrid.classList.remove('hidden');
      renderFavorites(favorites);
    }
  } catch (error) {
    alert('Error loading favorites: ' + error.message);
    noFavorites.classList.remove('hidden');
    favoritesGrid.classList.add('hidden');
  }

  hideSpinner();
}

function renderFavorites(favorites) {
  const grid = document.getElementById('favoritesGrid');
  grid.innerHTML = '';

  favorites.forEach(product => {
    const card = createProductCard(product);
    grid.appendChild(card);
  });
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';

  card.innerHTML = `
    <img src="${product.image}" alt="${product.title}" class="product-image">
    <div class="product-info">
      <span class="product-category">${product.category}</span>
      <h3 class="product-title">${product.title}</h3>
      <p class="product-description">${product.description}</p>
      <p class="product-price">PKR ${product.price.toLocaleString()}</p>
      <div class="product-actions">
        <button class="btn btn-add-cart btn-small" data-id="${product._id}">Add to Cart</button>
        <button class="btn btn-favorite btn-small active" data-id="${product._id}">❤️</button>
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

  // Remove from favorites
  const favoriteBtn = card.querySelector('.btn-favorite');
  favoriteBtn.addEventListener('click', () => handleToggleFavorite(product._id));

  return card;
}

async function handleAddToCart(productId) {
  try {
    await cartAPI.addItem(productId, 1);
    alert('Product added to cart!');
    updateCartCount();
  } catch (error) {
    alert('Error adding to cart: ' + error.message);
  }
}

async function handleToggleFavorite(productId) {
  try {
    await favoritesAPI.toggle(productId);
    // Reload favorites
    await loadFavorites();
  } catch (error) {
    alert('Error removing favorite: ' + error.message);
  }
}

function showSpinner() {
  document.getElementById('loadingSpinner').classList.remove('hidden');
}

function hideSpinner() {
  document.getElementById('loadingSpinner').classList.add('hidden');
}
