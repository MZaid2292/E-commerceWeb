// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to get token from localStorage
function getToken() {
  return localStorage.getItem('token');
}

// Helper function to get authorization headers
function getAuthHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
}

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: getAuthHeaders()
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'API Error');
    }

    return data;
  } catch (error) {
    throw error;
  }
}

// Auth API calls
const authAPI = {
  signup: (name, email, password) => {
    return apiCall('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    });
  },

  login: (email, password) => {
    return apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
  }
};

// Product API calls
const productsAPI = {
  getAll: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.minPrice) params.append('minPrice', filters.minPrice);
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
    if (filters.sort) params.append('sort', filters.sort);

    const queryString = params.toString();
    return apiCall(`/products${queryString ? '?' + queryString : ''}`);
  },

  getById: (id) => {
    return apiCall(`/products/${id}`);
  },

  search: (query) => {
    return apiCall(`/products/search?q=${encodeURIComponent(query)}`);
  }
};

// Cart API calls
const cartAPI = {
  addItem: (productId, quantity) => {
    return apiCall('/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity })
    });
  },

  getCart: () => {
    return apiCall('/cart');
  },

  updateItem: (productId, quantity) => {
    return apiCall('/cart/update', {
      method: 'PUT',
      body: JSON.stringify({ productId, quantity })
    });
  },

  removeItem: (productId) => {
    return apiCall(`/cart/remove/${productId}`, {
      method: 'DELETE'
    });
  }
};

// Favorites API calls
const favoritesAPI = {
  toggle: (productId) => {
    return apiCall('/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ productId })
    });
  },

  getAll: () => {
    return apiCall('/favorites');
  },

  check: (productId) => {
    return apiCall(`/favorites/check/${productId}`);
  }
};
