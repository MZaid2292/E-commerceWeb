// Navigation utility functions
function updateAuthNav() {
  const token = localStorage.getItem('token');
  const authNav = document.getElementById('authNav');

  if (token && authNav) {
    authNav.innerHTML = `
      <button id="logoutBtn" class="btn btn-secondary btn-small">Logout</button>
    `;
    document.getElementById('logoutBtn').addEventListener('click', logout);
  }
}

function logout() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
}

function isLoggedIn() {
  return !!localStorage.getItem('token');
}

function requireLogin() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}

async function updateCartCount() {
  if (!isLoggedIn()) {
    document.getElementById('cartCount').textContent = '0';
    return;
  }

  try {
    const response = await cartAPI.getCart();
    const count = response.data.items.length;
    document.getElementById('cartCount').textContent = count;
  } catch (error) {
    // Silent fail
  }
}

// Initialize navigation on page load
document.addEventListener('DOMContentLoaded', () => {
  updateAuthNav();
  updateCartCount();
});
