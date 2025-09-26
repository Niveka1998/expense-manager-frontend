export interface Expense {
  expenseId: number;
  title: string;
  amount: number;
  date: string; // ISO date string (e.g., "2025-09-19")
  note: string;
  budgetId: number;
  budgetTitle: string;
  categoryId: number;
  name: string;
  userId: number;
  username: string;
}

export interface ExpenseFormData {
  expenseId?: number;
  title: string;
  amount: number;
  date: string;
  note: string;
  budgetId: number;
  categoryId: number;
  budgetTitle: string;
  name: string;
  userId?: number;
  username?: string;
}



export interface ExpenseValidationResponse {
  isValid: boolean;
  message?: string;
  availableBudget?: number;
}

