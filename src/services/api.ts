import axios from 'axios';
import { LoginRequest, LoginResponse, SignupRequest, SignupResponse, User, ChangePasswordRequest, MessageResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8081';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (loginRequest: LoginRequest): Promise<LoginResponse> =>
    api.post('/auth/login', loginRequest).then(response => response.data),
  
  signup: (signupRequest: SignupRequest): Promise<SignupResponse> =>
    api.post('/auth/signup', signupRequest).then(response => response.data),
  
  validateToken: (token: string): Promise<boolean> =>
    api.post('/auth/validate', null, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(response => response.data),
  
  getUserInfo: (): Promise<User> =>
    api.get('/auth/user-info').then(response => response.data),
  
  refreshToken: (): Promise<{ token: string }> =>
    api.post('/auth/refresh').then(response => response.data),
  
  logout: (): Promise<MessageResponse> =>
    api.post('/auth/logout').then(response => response.data),
  
  changePassword: (changePasswordRequest: ChangePasswordRequest): Promise<MessageResponse> =>
    api.post('/auth/change-password', changePasswordRequest).then(response => response.data),
};

export default api;