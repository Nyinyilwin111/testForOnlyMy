import axios from 'axios';
import type { LoginRequest, SignupRequest, JwtResponse, User, Role, Permission } from '../types';
import { TOKEN } from '../config/Config';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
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
  login: async (data: LoginRequest): Promise<JwtResponse> => {
    const response = await api.post<JwtResponse>('/auth/signin', data);
    const resData = response.data;

    // store token
    if (resData.token) {
      localStorage.setItem(TOKEN, resData.token);
    }

    return resData; // user info + token
  },

  signup: (signupData: SignupRequest): Promise<string> =>
    api.post('/auth/signup', signupData).then(response => response.data),
};

export const adminAPI = {
  // User management
  getUsers: (): Promise<User[]> =>
    api.get('/admin/users').then(response => response.data),
  
  assignRolesToUser: (userId: number, roleNames: string[]): Promise<string> =>
    api.put(`/admin/users/${userId}/roles`, roleNames).then(response => response.data),

  // Role management
  getRoles: (): Promise<Role[]> =>
    api.get('/admin/roles').then(response => response.data),
  
  createRole: (role: Omit<Role, 'id'>): Promise<string> =>
    api.post('/admin/roles', role).then(response => response.data),
  
  assignPermissionsToRole: (roleId: number, permissionNames: string[]): Promise<string> =>
    api.put(`/admin/roles/${roleId}/permissions`, permissionNames).then(response => response.data),

  // Permission management
  getPermissions: (): Promise<Permission[]> =>
    api.get('/admin/permissions').then(response => response.data),
  
  createPermission: (permission: Omit<Permission, 'id'>): Promise<string> =>
    api.post('/admin/permissions', permission).then(response => response.data),

   deletePermission: (permissionId: number): Promise<string> =>
    api.delete(`/admin/permissions/${permissionId}`).then(response => response.data),

   deleteRole: (roleId: number): Promise<string> =>
    api.delete(`/admin/roles/${roleId}`).then(response => response.data),
   
};

export default api;