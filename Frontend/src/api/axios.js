import axios from 'axios';
import useAuthStore from '../context/authStore';
import { requestStarted, requestFinished } from '../context/serverStatusStore';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  requestStarted();
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// An expired or revoked token logs the user out; ProtectedRoute then sends
// them to the login screen. Login itself returns 401 for wrong passwords, so
// it's excluded.
api.interceptors.response.use(
  (response) => {
    requestFinished(true);
    return response;
  },
  (error) => {
    requestFinished(Boolean(error.response));
    const url = error.config?.url || '';
    if (error.response?.status === 401 && !url.startsWith('/auth/login')) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);

export default api;
