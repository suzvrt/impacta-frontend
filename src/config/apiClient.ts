import axios from 'axios';
import { API_CONFIG } from './api';

// Tokens are now managed via HttpOnly cookies

// Create axios instance with base configuration
export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Include cookies in all requests
});

// Request interceptor - tokens are now handled via HttpOnly cookies
apiClient.interceptors.request.use(
  (config) => {
    // Cookies are included automatically due to withCredentials: true
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access - clear localStorage data (tokens are now in HttpOnly cookies)
      localStorage.removeItem('user_data');
      localStorage.removeItem('company_data');
      localStorage.removeItem('consent_status');
      localStorage.removeItem('session_timeout');
      localStorage.removeItem('last_activity');
      // Redirect to login
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient; 