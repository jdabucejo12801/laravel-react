import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  withCredentials: true, // Important for Sanctum authentication
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// Add response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear any stored auth data on 401
      localStorage.removeItem('user');
      sessionStorage.clear();

      // Only redirect if not already on login/register page
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/register') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  // Get CSRF cookie before making authenticated requests
  getCsrfCookie: () => api.get('/sanctum/csrf-cookie'),

  // Register new user
  register: (data: { name: string; email: string; password: string; password_confirmation: string }) =>
    api.post('/api/register', data),

  // Login user
  login: (data: { email: string; password: string }) =>
    api.post('/api/login', data),

  // Logout user
  logout: () => api.post('/api/logout'),

  // Get authenticated user
  getUser: () => api.get('/api/user'),
};

export default api;