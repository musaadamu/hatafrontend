/**
 * API Service
 * Handles all API calls to the backend
 */

import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 0,  // No timeout - allow unlimited processing time for CPU-based explainability
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  getProfile: () => api.get('/api/auth/me'),
};

// Prediction API
export const predictionAPI = {
  predict: (data, signal) => api.post('/api/predictions/predict', data, { signal }),
  getHistory: (page = 1, limit = 20) =>
    api.get(`/api/predictions/history?page=${page}&limit=${limit}`),
  getById: (id) => api.get(`/api/predictions/${id}`),
};

// Feedback API
export const feedbackAPI = {
  submit: (data) => api.post('/api/feedback', data),
  getByPrediction: (predictionId) => 
    api.get(`/api/feedback/prediction/${predictionId}`),
};

// Statistics API
export const statisticsAPI = {
  getOverview: () => api.get('/api/statistics/overview'),
  getPredictions: () => api.get('/api/statistics/predictions'),
  getBias: () => api.get('/api/statistics/bias'),
  getRecent: (limit = 10) => api.get(`/api/statistics/recent?limit=${limit}`),
};

// Admin API
export const adminAPI = {
  getUsers: () => api.get('/api/admin/users'),
  getPerformance: () => api.get('/api/admin/performance'),
  getDashboard: () => api.get('/api/admin/dashboard'),
  addPerformance: (data) => api.post('/api/admin/performance', data),
};

export default api;

