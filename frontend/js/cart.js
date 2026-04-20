// Cart page logic
document.addEventListener('DOMContentLoaded', () => {
  if (requireLogin()) {
    loadCart();
  }
});

async function loadCart() {
  showSpinner();

  try {
    const response = await cartAPI.getCart();
    const cart = response.data;

    if (cart.items.length === 0) {
      displayEmptyCart();
    } else {
      displayCart(cart);
    }
  } catch (error) {
    alert('Error loading cart: ' + error.message);
    displayEmptyCart();
  }

  hideSpinner();
}

function displayEmptyCart() {
  document.getElementById('emptyCart').classList.remove('hidden');
  document.getElementById('cartContent').classList.add('hidden');
}

function displayCart(cart) {
  document.getElementById('emptyCart').classList.add('hidden');
  document.getElementById('cartContent').classList.remove('hidden');

  const itemsList = document.getElementById('cartItems');
  itemsList.innerHTML = '';

  cart.items.forEach(item => {
    const cartItem = createCartItem(item);
    itemsList.appendChild(cartItem);
  });

  // Update totals
  updateTotals(cart);
}

function createCartItem(item) {
  const div = document.createElement('div');
  div.className = 'cart-item';
  div.id = `item-${item.productId._id}`;

  const total = (item.productId.price * item.quantity);

  div.innerHTML = `
    <img src="${item.productId.image}" alt="${item.productId.title}" class="cart-item-image">
    <div class="cart-item-details">
      <h3>${item.productId.title}</h3>
      <p>PKR ${item.productId.price.toLocaleString()} each</p>
      <div class="cart-item-quantity">
        <button class="qty-btn" data-id="${item.productId._id}" data-action="decrease">-</button>
        <input type="number" value="${item.quantity}" class="qty-input" data-id="${item.productId._id}" min="1">
        <button class="qty-btn" data-id="${item.productId._id}" data-action="increase">+</button>
      </div>
    </div>
    <div>
      <p class="cart-item-total">PKR ${total.toLocaleString()}</p>
      <button class="cart-item-remove" data-id="${item.productId._id}">Remove</button>
    </div>
  `;

  // Quantity buttons
  const decreaseBtn = div.querySelector('[data-action="decrease"]');
  const increaseBtn = div.querySelector('[data-action="increase"]');
  const qtyInput = div.querySelector('.qty-input');

  decreaseBtn.addEventListener('click', () => {
    let qty = parseInt(qtyInput.value);
    if (qty > 1) {
      qtyInput.value = qty - 1;
      updateQuantity(item.productId._id, qty - 1);
    }
  });

  increaseBtn.addEventListener('click', () => {
    let qty = parseInt(qtyInput.value);
    qtyInput.value = qty + 1;
    updateQuantity(item.productId._id, qty + 1);
  });

  qtyInput.addEventListener('change', () => {
    let qty = parseInt(qtyInput.value);
    if (qty < 1) qty = 1;
    qtyInput.value = qty;
    updateQuantity(item.productId._id, qty);
  });

  // Remove button
  const removeBtn = div.querySelector('.cart-item-remove');
  removeBtn.addEventListener('click', () => {
    removeFromCart(item.productId._id);
  });

  return div;
}

async function updateQuantity(productId, quantity) {
  showSpinner();
  try {
    await cartAPI.updateItem(productId, quantity);
    await loadCart();
  } catch (error) {
    alert('Error updating quantity: ' + error.message);
    await loadCart();
  }
  hideSpinner();
}

async function removeFromCart(productId) {
  if (!confirm('Are you sure you want to remove this item?')) {
    return;
  }

  showSpinner();
  try {
    await cartAPI.removeItem(productId);
    await loadCart();
    updateCartCount();
  } catch (error) {
    alert('Error removing item: ' + error.message);
  }
  hideSpinner();
}

function updateTotals(cart) {
  const subtotal = cart.total;
  const shipping = 0;
  const total = subtotal + shipping;

  document.getElementById('subtotal').textContent = `PKR ${subtotal.toLocaleString()}`;
  document.getElementById('total').textContent = `PKR ${total.toLocaleString()}`;
}

function showSpinner() {
  document.getElementById('loadingSpinner').classList.remove('hidden');
}

function hideSpinner() {
  document.getElementById('loadingSpinner').classList.add('hidden');
}
