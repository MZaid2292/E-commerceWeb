// Product detail page logic
document.addEventListener('DOMContentLoaded', async () => {
  // Get product ID from URL
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');

  if (!productId) {
    document.getElementById('productDetail').innerHTML = '<p>Product not found</p>';
    return;
  }

  await loadProductDetail(productId);
});

async function loadProductDetail(productId) {
  const detailSection = document.getElementById('productDetail');
  showSpinner();

  try {
    const response = await productsAPI.getById(productId);
    const product = response.data;

    detailSection.innerHTML = `
      <div>
        <img src="${product.image}" alt="${product.title}" class="product-detail-image">
      </div>
      <div class="product-detail-info">
        <span class="product-detail-category">${product.category}</span>
        <h1>${product.title}</h1>
        <p class="product-detail-price">PKR ${product.price.toLocaleString()}</p>
        <p class="product-detail-description">${product.description}</p>
        
        <div class="detail-actions">
          <button class="btn btn-primary" id="addToCartBtn">Add to Cart</button>
          <button class="btn btn-secondary" id="addToFavBtn">Add to Favorites</button>
        </div>

        <div id="successMessage" class="success-message hidden" style="margin-top: 1rem;">
          Product added successfully!
        </div>
      </div>
    `;

    // Add event listeners
    document.getElementById('addToCartBtn').addEventListener('click', () => {
      handleAddToCart(product._id);
    });

    document.getElementById('addToFavBtn').addEventListener('click', () => {
      handleToggleFavorite(product._id);
    });

    // Check if product is in favorites
    if (isLoggedIn()) {
      await checkIfFavorite(product._id);
    }
  } catch (error) {
    detailSection.innerHTML = `<p>Error loading product: ${error.message}</p>`;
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
    
    // Show success message
    const successMsg = document.getElementById('successMessage');
    successMsg.textContent = 'Product added to cart!';
    successMsg.classList.remove('hidden');
    
    setTimeout(() => {
      successMsg.classList.add('hidden');
    }, 3000);

    updateCartCount();
  } catch (error) {
    alert('Error adding to cart: ' + error.message);
  }
}

async function handleToggleFavorite(productId) {
  if (!isLoggedIn()) {
    alert('Please login to add favorites');
    window.location.href = 'login.html';
    return;
  }

  try {
    await favoritesAPI.toggle(productId);
    const btn = document.getElementById('addToFavBtn');
    btn.classList.toggle('active');
    
    if (btn.classList.contains('active')) {
      btn.textContent = 'Remove from Favorites';
    } else {
      btn.textContent = 'Add to Favorites';
    }
  } catch (error) {
    alert('Error toggling favorite: ' + error.message);
  }
}

async function checkIfFavorite(productId) {
  try {
    const response = await favoritesAPI.check(productId);
    const btn = document.getElementById('addToFavBtn');
    
    if (response.isFavorite) {
      btn.classList.add('active');
      btn.textContent = 'Remove from Favorites';
    } else {
      btn.textContent = 'Add to Favorites';
    }
  } catch (error) {
    // Silent fail
  }
}

function showSpinner() {
  document.getElementById('loadingSpinner').classList.remove('hidden');
}

function hideSpinner() {
  document.getElementById('loadingSpinner').classList.add('hidden');
}
