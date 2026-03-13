import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add a request interceptor to add the JWT token to requests if it exists
api.interceptors.request.use(
  (config) => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        if (user && user.token) {
          config.headers.Authorization = `Bearer ${user.token}`;
        }
      } catch (e) {
        console.error('Error parsing user from localStorage', e);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth Service
export const authService = {
  login: async (username, password) => {
    const response = await api.post('/auth/login', { username, password });
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },
  register: async (username, email, password) => {
    const response = await api.post('/auth/register', { username, email, password });
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }
};

// Package Service
export const packageService = {
  getAllPackages: async () => {
    const response = await api.get('/packages');
    return response.data;
  },
  getPackageById: async (id) => {
    const response = await api.get(`/packages/${id}`);
    return response.data;
  }
};

// Subscription Service
export const subscriptionService = {
  subscribe: async (userId, packageId) => {
    const response = await api.post('/subscriptions', { userId, packageId });
    return response.data;
  },
  getUserSubscriptions: async (userId) => {
    const response = await api.get(`/subscriptions/user/${userId}`);
    return response.data;
  }
};

export default api;
