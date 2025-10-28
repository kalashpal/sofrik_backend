import axios from 'axios';
import { AuthResponse, Project, Task } from '../types';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    console.log('🚀 Making request:', {
      method: config.method,
      url: config.url,
      baseURL: config.baseURL,
      fullURL: `${config.baseURL}${config.url}`,
      headers: config.headers,
      data: config.data,
      token: token ? 'Present' : 'Missing',
    });
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor to catch errors
api.interceptors.response.use(
  (response) => {
    console.log('✅ Response received:', {
      status: response.status,
      data: response.data,
    });
    return response;
  },
  (error) => {
    console.error('❌ API Error:', {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      config: {
        method: error.config?.method,
        url: error.config?.url,
        data: error.config?.data,
      },
    });
    
    // If unauthorized, redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { email, password }),
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),
};

// Projects API
export const projectsAPI = {
  getAll: (page = 1, limit = 10, search = '') =>
    api.get<{ projects: Project[]; total: number; page: number; totalPages: number }>(
      `/projects?page=${page}&limit=${limit}&search=${search}`
    ),
  getOne: (id: string) => api.get<Project>(`/projects/${id}`),
  create: (data: Partial<Project>) => {
    console.log('📝 Creating project with data:', data);
    return api.post<Project>('/projects', data);
  },
  update: (id: string, data: Partial<Project>) => {
    console.log('📝 Updating project:', { id, data });
    return api.patch<Project>(`/projects/${id}`, data);
  },
  delete: (id: string) => {
    console.log('🗑️ Deleting project:', id);
    return api.delete(`/projects/${id}`);
  },
};

// Tasks API
export const tasksAPI = {
  getByProject: (projectId: string, status?: string) => {
    const url = `/tasks/project/${projectId}${status ? `?status=${status}` : ''}`;
    return api.get<Task[]>(url);
  },
  getOne: (id: string) => api.get<Task>(`/tasks/${id}`),
  create: (data: Partial<Task>) => {
    console.log('📝 Creating task with data:', data);
    return api.post<Task>('/tasks', data);
  },
  update: (id: string, data: Partial<Task>) => {
    console.log('📝 Updating task:', { id, data });
    return api.patch<Task>(`/tasks/${id}`, data);
  },
  delete: (id: string) => {
    console.log('🗑️ Deleting task:', id);
    return api.delete(`/tasks/${id}`);
  },
};

export default api;
