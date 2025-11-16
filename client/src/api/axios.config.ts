import axios from 'axios';
import { useAuthStore } from '@/store/authStore';
import { toast } from 'sonner';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle errors
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const message = error.response?.data?.message || error.message;

    switch (status) {
      case 401:
        toast.error('Session expired', {
          description: 'Please log in again',
        });
        useAuthStore.getState().logout();
        window.location.href = '/auth/login';
        break;

      case 403:
        toast.error('Access denied', {
          description: 'You do not have permission',
        });
        break;

      case 404:
        toast.error('Not found', {
          description: message || 'Resource not found',
        });
        break;

      case 429:
        toast.error('Too many requests', {
          description: 'Please slow down',
        });
        break;

      case 500:
      case 502:
      case 503:
        toast.error('Server error', {
          description: 'Please try again later',
        });
        break;

      default:
        if (message) {
          toast.error('Error', { description: message });
        }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;