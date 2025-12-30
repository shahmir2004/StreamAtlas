import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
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
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (userData) => api.post('/auth/register', userData),
  changePassword: (data) => api.post('/auth/change-password', data)
};

// Movies API
export const moviesAPI = {
  getAll: (page = 1, limit = 20) => api.get(`/movies?page=${page}&limit=${limit}`),
  getFeatured: () => api.get('/movies/featured'),
  getById: (id) => api.get(`/movies/${id}`),
  getReviews: (id) => api.get(`/movies/${id}/reviews`),
  search: (params) => api.get('/movies/search', { params }),
  getByGenre: (genreId, page = 1) => api.get(`/movies/genre/${genreId}?page=${page}`)
};

// Users API
export const usersAPI = {
  getProfile: () => api.get('/users/profile'),
  getSubscription: () => api.get('/users/subscription'),
  getFavorites: () => api.get('/users/favorites'),
  addFavorite: (movieId) => api.post(`/users/favorites/${movieId}`),
  removeFavorite: (movieId) => api.delete(`/users/favorites/${movieId}`),
  getHistory: (page = 1) => api.get(`/users/history?page=${page}`),
  updateHistory: (data) => api.post('/users/history', data)
};

// Genres API
export const genresAPI = {
  getAll: () => api.get('/genres')
};

export default api;
