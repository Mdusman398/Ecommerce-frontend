import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add a request interceptor to include the auth token
api.interceptors.request.use((config) => {
  const user = JSON.parse(localStorage.getItem('nike_user'));
  if (user && user.token) {
    config.headers.Authorization = `Bearer ${user.token}`;
  }
  return config;
});

export const productService = {
  getProducts: async (category) => {
    const response = await api.get('/products', {
      params: category ? { category } : {},
    });
    return response.data.map(p => ({ ...p, id: p._id, name: p.title }));
  },
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    const p = response.data;
    return { ...p, id: p._id, name: p.title };
  },
  createProduct: async (productData) => {
    const data = { ...productData, title: productData.name || productData.title };
    const response = await api.post('/products', data);
    const p = response.data;
    return { ...p, id: p._id, name: p.title };
  },
  updateProduct: async (id, productData) => {
    const data = { ...productData, title: productData.name || productData.title };
    const response = await api.put(`/products/${id}`, data);
    const p = response.data;
    return { ...p, id: p._id, name: p.title };
  },
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

export const authService = {
  signup: async (userData) => {
    const data = {
      ...userData,
      name: userData.name || `${userData.firstName} ${userData.lastName}`.trim(),
    };
    const response = await api.post('/auth/signup', data);
    return response.data;
  },
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },
  getCurrentUser: () => {
    const saved = localStorage.getItem('nike_user');
    return saved ? JSON.parse(saved) : null;
  },
  setCurrentUser: (user) => {
    if (user) {
      localStorage.setItem('nike_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('nike_user');
    }
  },
};

export const orderService = {
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },
  getMyOrders: async () => {
    const response = await api.get('/orders/myorders');
    return response.data;
  },
  getAllOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },
  updateOrderStatus: async (id, status) => {
    const response = await api.put(`/orders/${id}/status`, { status });
    return response.data;
  },
};

export const cartService = {
  getCart: async () => {
    const saved = localStorage.getItem('nike_cart');
    return saved ? JSON.parse(saved) : [];
  },
  saveCart: async (cart) => {
    localStorage.setItem('nike_cart', JSON.stringify(cart));
  },
};

export default api;
