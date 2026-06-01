import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Employee APIs
export const employeeAPI = {
  getAll: () => api.get('/employees'),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`)
};

// Department APIs
export const departmentAPI = {
  getAll: () => api.get('/departments'),
  getByCode: (code) => api.get(`/departments/${code}`),
  create: (data) => api.post('/departments', data),
  update: (code, data) => api.put(`/departments/${code}`, data),
  delete: (code) => api.delete(`/departments/${code}`)
};

// Salary APIs
export const salaryAPI = {
  getAll: () => api.get('/salaries'),
  getById: (id) => api.get(`/salaries/${id}`),
  getByEmployee: (employeeNumber) => api.get(`/salaries/employee/${employeeNumber}`),
  create: (data) => api.post('/salaries', data),
  update: (id, data) => api.put(`/salaries/${id}`, data),
  delete: (id) => api.delete(`/salaries/${id}`)
};

export default api;
