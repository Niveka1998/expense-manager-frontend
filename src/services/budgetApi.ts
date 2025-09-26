import axios from 'axios';
import { Budget, BudgetFormData } from '../types/budget';

const API_BASE_URL = process.env.REACT_APP_BUDGET_API_URL || 'http://localhost:8083';

// Create axios instance with auth token
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor to include auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const budgetAPI = {
   getAllBudgets: (): Promise<Budget[]> => 
    api.get('/budget/get-all-budgets').then(response => response.data),

  addBudget: (budgetData: BudgetFormData): Promise<void> =>
    api.post('/budget/add-new-budget', budgetData),

  updateBudget: (id: number, budgetData: BudgetFormData): Promise<void> =>
    api.put(`/budget/update-budget/${id}`, budgetData),

  deleteBudget: (id: number): Promise<void> =>
    api.delete(`/budget/${id}`),

  getBudgetById: (id: number): Promise<Budget> =>
    api.get(`/budget/${id}`).then(response => response.data),
};