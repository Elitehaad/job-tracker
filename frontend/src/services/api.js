import axios from 'axios';
import { useAuthStore } from '../store/authStore';

// Base axios instance — all requests go through /api (proxied to backend by Vite)
const api = axios.create({ baseURL: '/api' });

// Attach the JWT token to every outgoing request automatically
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the server returns 401, the token is invalid/expired — log the user out
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) useAuthStore.getState().logout();
    return Promise.reject(err);
  }
);

// --- Auth ---
export const login = (data) => api.post('/auth/login', data).then((r) => r.data);
export const register = (data) => api.post('/auth/register', data).then((r) => r.data);

// --- Applications ---
export const getApplications = (params) => api.get('/applications', { params }).then((r) => r.data);
export const getStats = () => api.get('/applications/stats').then((r) => r.data);
export const getApplication = (id) => api.get(`/applications/${id}`).then((r) => r.data);
export const createApplication = (data) => api.post('/applications', data).then((r) => r.data);
export const updateApplication = (id, data) => api.patch(`/applications/${id}`, data).then((r) => r.data);
export const deleteApplication = (id) => api.delete(`/applications/${id}`);
