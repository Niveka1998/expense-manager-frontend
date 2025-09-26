export interface Budget {
  budgetId: number;
  budgetTitle: string;
  amount: number;
  year: number;
  month: number;
  userId: number;
  username: string;
}

export interface BudgetFormData {
  budgetTitle: string;
  amount: number;
  year: number;
  month: number; 
}