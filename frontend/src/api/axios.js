import axios from 'axios';

// Create an instance built for our backend
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1',
  withCredentials: true, // Important for sending/receiving httpOnly cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle 401 Unauthorized globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Potentially dispatch a logout event, or redirect to login
      // But we will handle this mostly in the AuthContext to avoid circular dependencies
      console.warn("Unauthorized access - user might need to log in again.");
    }
    return Promise.reject(error);
  }
);

export default api;
