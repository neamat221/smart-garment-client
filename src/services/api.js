import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sg_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('sg_token');
      localStorage.removeItem('sg_user');
    }
    return Promise.reject(err);
  }
);

// ---- Auth ----
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getProfile = () => api.get('/auth/profile');

// ---- Inspection ----
export const uploadInspection = (formData) =>
  api.post('/inspection/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const analyzeInspection = (id) => api.post(`/inspection/analyze`, { id });
export const getHistory = (params) => api.get('/inspection/history', { params });
export const getInspection = (id) => api.get(`/inspection/${id}`);
export const deleteInspection = (id) => api.delete(`/inspection/${id}`);

// ---- Dashboard ----
export const getSummary = () => api.get('/dashboard/summary');
export const getDefectStats = () => api.get('/dashboard/defects');
export const getWeeklyStats = () => api.get('/dashboard/statistics');

export default api;
