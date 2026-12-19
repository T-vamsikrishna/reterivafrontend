
import axios from 'axios';

// =====================================
// API CONFIGURATION
// =====================================

const API_BASE = (
  import.meta.env.VITE_API_BASE ||
  (import.meta.env.DEV ? 'http://localhost:5000/api' : '')
).replace(/\/+$/, '');

if (!API_BASE) {
  throw new Error('VITE_API_BASE must be configured for production builds.');
}

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
  headers: {
    Accept: 'application/json',
  },
});

// =====================================
// JWT AUTHENTICATION
// =====================================

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =====================================
// RESPONSE ERROR HANDLING
// =====================================

apiClient.interceptors.response.use(
  (response) => response.data,

  (error) => {
    if (error.response) {
      const status = error.response.status;

      const message =
        error.response.data?.error ||
        error.response.data?.message ||
        `Server error: ${status}`;

      console.error('API Error:', {
        url: error.config?.url,
        fullURL: error.config?.baseURL + error.config?.url,
        status,
        message,
      });

      return Promise.reject(
        new Error(`${message} (${status})`)
      );
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new Error('Server request timed out. Please try again.')
      );
    }

    console.error('Network Error:', error.message);

    return Promise.reject(
      new Error(
        'Unable to connect to the server. Check your internet connection and CORS configuration.'
      )
    );
  }
);

// =====================================
// ITEMS API
// =====================================

export async function fetchItems(query = {}) {
  return apiClient.get('/items', {
    params: query,
  });
}

export async function getItemById(id) {
  return apiClient.get(`/items/${encodeURIComponent(id)}`);
}

export async function addItem(item, image = null) {
  const formData = new FormData();

  Object.entries({
    title: item.title,
    description: item.description,
    location: item.location,
    itemType: item.itemType,
    userContact: item.userContact,
  }).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  if (image) {
    formData.append('image', image);
  }

  return apiClient.post('/items', formData);
}

export async function updateItem(itemId, item, image = null) {
  const formData = new FormData();

  Object.entries({
    title: item.title,
    description: item.description,
    location: item.location,
    itemType: item.itemType,
    userContact: item.userContact,
  }).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, value);
    }
  });

  if (image) {
    formData.append('image', image);
  }

  return apiClient.put(
    `/items/${encodeURIComponent(itemId)}`,
    formData
  );
}

export async function deleteItem(itemId) {
  return apiClient.delete(
    `/items/${encodeURIComponent(itemId)}`
  );
}

export async function getUserItems() {
  return apiClient.get('/items/user/my-items');
}

// =====================================
// AUTH API
// =====================================

export async function login(payload) {
  return apiClient.post('/auth/login', payload);
}

export async function register(payload) {
  return apiClient.post('/auth/register', payload);
}

// =====================================
// FAVORITES API
// =====================================

export async function saveFavorite(itemId) {
  return apiClient.post(
    `/favorites/${encodeURIComponent(itemId)}`
  );
}

export async function removeFavorite(itemId) {
  return apiClient.delete(
    `/favorites/${encodeURIComponent(itemId)}`
  );
}

export async function getFavorites() {
  return apiClient.get('/favorites');
}

// =====================================
// MESSAGES API
// =====================================

export async function sendMessage(itemId, payload) {
  return apiClient.post(
    `/messages/${encodeURIComponent(itemId)}`,
    payload
  );
}

export async function getMessages(itemId) {
  return apiClient.get(
    `/messages/${encodeURIComponent(itemId)}`
  );
}

// =====================================
// EXPORT
// =====================================

export default apiClient;
