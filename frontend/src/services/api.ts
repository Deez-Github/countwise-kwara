import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token if available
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

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;

// Dashboard API
export const dashboardApi = {
  getStats: () => api.get('/api/dashboard/stats'),
};

// Geographic API
export const geographicApi = {
  getLGAs: () => api.get('/api/geographic/lgas'),
  getWards: () => api.get('/api/geographic/wards'),
  getLGA: (id: string) => api.get(`/api/geographic/lga/${id}`),
};

// Population API
export const populationApi = {
  getRecords: () => api.get('/api/population/records'),
  getRecord: (id: string) => api.get(`/api/population/record/${id}`),
  createRecord: (data: any) => api.post('/api/population/records', data),
  updateRecord: (id: string, data: any) => api.put(`/api/population/record/${id}`, data),
  deleteRecord: (id: string) => api.delete(`/api/population/record/${id}`),
};

// Data Source API
export const dataSourceApi = {
  getAll: () => api.get('/api/datasources'),
  create: (data: any) => api.post('/api/datasources', data),
};

// Submission API
export const submissionApi = {
  getSubmissions: () => api.get('/api/submissions'),
  getSubmission: (id: string) => api.get(`/api/submissions/${id}`),
  createSubmission: (data: any) => api.post('/api/submissions', data),
};

// FieldProof API
export const fieldproofApi = {
  validate: (data: any) => api.post('/api/fieldproof/validate', data),
  compare: (data: any) => api.post('/api/fieldproof/compare', data),
  detectDuplicates: (data: any) => api.post('/api/fieldproof/duplicates', data),
  analyze: (data: any) => api.post('/api/fieldproof/analysis', data),
};

// Verification API
export const verificationApi = {
  getPending: () => api.get('/api/verification/pending'),
  approve: (id: string) => api.post(`/api/verification/approve/${id}`),
  reject: (id: string) => api.post(`/api/verification/reject/${id}`),
};