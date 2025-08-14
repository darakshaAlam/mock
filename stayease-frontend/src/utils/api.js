import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('stayease_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('stayease_token');
      localStorage.removeItem('stayease_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API Methods
export const apiService = {
  // Auth endpoints
  auth: {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
    logout: () => api.post('/auth/logout'),
    getProfile: () => api.get('/auth/profile'),
  },

  // Hotels endpoints
  hotels: {
    getAll: (params = {}) => api.get('/hotels', { params }),
    getById: (id) => api.get(`/hotels/${id}`),
    search: (searchData) => api.post('/hotels/search', searchData),
    getFeatured: () => api.get('/hotels/featured'),
  },

  // Bookings endpoints
  bookings: {
    create: (bookingData) => api.post('/bookings', bookingData),
    getByUser: () => api.get('/bookings/user'),
    getById: (id) => api.get(`/bookings/${id}`),
    cancel: (id) => api.patch(`/bookings/${id}/cancel`),
  },

  // Reviews endpoints
  reviews: {
    getByHotel: (hotelId) => api.get(`/reviews/hotel/${hotelId}`),
    create: (reviewData) => api.post('/reviews', reviewData),
    update: (id, reviewData) => api.patch(`/reviews/${id}`, reviewData),
    delete: (id) => api.delete(`/reviews/${id}`),
  },
};

export default api;