import axios from 'axios';
import { Expense, ExpenseFormData, ExpenseValidationResponse } from '../types/expense';

const API_BASE_URL = process.env.REACT_APP_EXPENSE_API_URL || 'http://localhost:8084';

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

// Add response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const expenseAPI = {
  // Get all expenses
  getAllExpenses: (): Promise<Expense[]> => 
    api.get('/expense/get-all-expenses').then(response => response.data),

  // Add new expense
  addExpense: (expenseData: ExpenseFormData): Promise<void> =>
    api.post('/expense/add-new-expense', expenseData),

  // Add expense with validation
  addExpenseWithValidation: (expenseData: ExpenseFormData): Promise<Expense> =>
    api.post('/expense/add-expense-with-validation', expenseData).then(response => response.data),

  // Update expense
  updateExpense: (expenseData: ExpenseFormData): Promise<void> =>
    api.put('/expense/update-expense', expenseData),

  // Delete expense
  deleteExpense: (id: number): Promise<void> =>
    api.delete(`/expense/${id}`),

  // Get expense by ID
  getExpenseById: (id: number): Promise<Expense> =>
    api.get(`/expense/${id}`).then(response => response.data),

  // Get expenses by budget ID
  getExpensesByBudgetId: (budgetId: number): Promise<Expense[]> =>
    api.get(`/expense/budget/${budgetId}`).then(response => response.data),

  // Get expenses by category ID
  getExpensesByCategoryId: (categoryId: number): Promise<Expense[]> =>
    api.get(`/expense/category/${categoryId}`).then(response => response.data),

  // Get expenses by date range
  getExpensesByDateRange: (startDate: string, endDate: string): Promise<Expense[]> =>
    api.get(`/expense/date-range?start=${startDate}&end=${endDate}`).then(response => response.data),

  // Get monthly expenses summary
  getMonthlyExpenses: (year: number, month: number): Promise<{total: number, expenses: Expense[]}> =>
    api.get(`/expense/monthly?year=${year}&month=${month}`).then(response => response.data),
};