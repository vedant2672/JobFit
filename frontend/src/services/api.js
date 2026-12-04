import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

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

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

export const resumeAPI = {
  upload: (formData) => api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAll: () => api.get('/resume')
};

export const analysisAPI = {
  create: (data) => api.post('/analysis', data),
  getHistory: () => api.get('/analysis/history'),
  getById: (id) => api.get(`/analysis/${id}`),
  generateOutreach: (id) => api.post(`/analysis/${id}/outreach`),
  generateInterviewQuestions: (id) => api.post(`/analysis/${id}/interview-questions`)
};

export const profileAPI = {
  get: () => api.get('/profile')
};

export default api;
