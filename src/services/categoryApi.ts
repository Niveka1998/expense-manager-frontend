import axios from 'axios';
import { Category, CategoryFormData } from '../types/category';

const API_BASE_URL = process.env.REACT_APP_CATEGORY_API_URL || 'http://localhost:8082'; 

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  console.log('Adding token to category request:', token ? 'YES' : 'NO');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => {
    console.log('Category API Success:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('Category API Error:', {
      status: error.response?.status,
      url: error.config?.url,
      message: error.message,
      data: error.response?.data
    });
    
    if (error.response?.status === 401 || error.response?.status === 403) {
      console.log('Authentication failed, redirecting to login');
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const categoryAPI = {
  // Get all categories for current user
  getAllCategories: (): Promise<Category[]> => 
    api.get('/category/get-all-categories').then(response => response.data),

  // Add new category
  addCategory: (categoryData: CategoryFormData): Promise<Category> =>
    api.post('/category/add-new-category', categoryData).then(response => response.data),

  // Update category
  updateCategory: (id: number, categoryData: CategoryFormData): Promise<Category> =>
    api.put(`/category/update-category/${id}`, categoryData).then(response => response.data),

  // Delete category
  deleteCategory: (id: number): Promise<void> =>
    api.delete(`/category/${id}`),

  // Get category by ID
  getCategoryById: (id: number): Promise<Category> =>
    api.get(`/category/${id}`).then(response => response.data),

  // Search categories by name
  searchCategories: (name: string): Promise<Category[]> =>
    api.get(`/category/search?name=${encodeURIComponent(name)}`).then(response => response.data),

  // Get categories by budget ID (if needed)
  getCategoriesByBudgetId: (budgetId: number): Promise<Category[]> =>
    api.get(`/category/budget/${budgetId}`).then(response => response.data),
};

// Utility function to test category service connection
export const testCategoryService = async (): Promise<boolean> => {
  try {
    const response = await api.get('/category/get-all-categories');
    return response.status === 200;
  } catch (error) {
    console.error('Category service test failed:', error);
    return false;
  }
};