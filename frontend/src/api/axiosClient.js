import axios from 'axios';
import { useAppStore } from '../stores/useAppStore';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    const { token, lang } = useAppStore.getState();
    config.headers['Accept-Language'] = lang || 'en';
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error?.response?.status;
    if (status === 401 && typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
      useAppStore.getState().logout();
    }
    const message =
      error?.response?.data?.message ||
      error?.message ||
      'Network error while communicating with API';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
