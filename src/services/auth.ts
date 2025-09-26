import { authAPI } from './api';

export const isAuthenticated = (): boolean => {
  const token = localStorage.getItem('token');
  return !!token;
};

export const getToken = (): string | null => {
  return localStorage.getItem('token');
};

export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

export const removeToken = (): void => {
  localStorage.removeItem('token');
};

export const validateToken = async (): Promise<boolean> => {
  const token = getToken();
  if (!token) return false;
  
  try {
    return await authAPI.validateToken(token);
  } catch (error) {
    console.error('Token validation failed:', error);
    return false;
  }
};