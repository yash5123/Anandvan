import axios from 'axios';

// Create an instance built for our backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true, // Important for sending/receiving httpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token if it exists (fixes Safari cross-domain issues)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

// Response interceptor to handle 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Potentially dispatch a logout event, or redirect to login
      // But we will handle this mostly in the AuthContext to avoid circular dependencies
      if (!error.config.url.includes('/auth/me')) {
        console.warn("Unauthorized access - user might need to log in again.");
      }
    }
    return Promise.reject(error);
  }
);

export default api;
