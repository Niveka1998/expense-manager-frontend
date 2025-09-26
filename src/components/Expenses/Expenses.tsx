import React, { useState, useEffect } from 'react';
import BaseLayout from '../Common/BaseLayout';
import { expenseAPI } from '../../services/expenseApi';
import { budgetAPI } from '../../services/budgetApi';
import { categoryAPI } from '../../services/categoryApi';
import { Expense } from '../../types/expense';
import { Budget } from '../../types/budget';
import { Category } from '../../types/category';
import './Expenses.css';

interface ExpenseFormData {
  title: string;
  amount: number;
  date: string;
  note: string;
  budgetId: number;
  categoryId: number;
  budgetTitle: string;
  name: string;
  userId: number;
  username: string;
}

const Expenses: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [filter, setFilter] = useState({
    budgetId: '',
    categoryId: '',
    month: '',
    year: new Date().getFullYear().toString()
  });

  const [formData, setFormData] = useState<ExpenseFormData>({
    title: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    note: '',
    budgetId: 0,
    categoryId: 0,
    budgetTitle: '',
    name: '',
    userId: 0,
    username: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [expensesData, budgetsData, categoriesData] = await Promise.all([
        expenseAPI.getAllExpenses(),
        budgetAPI.getAllBudgets(),
        categoryAPI.getAllCategories()
      ]);
      
      setExpenses(expensesData);
      setBudgets(budgetsData);
      setCategories(categoriesData);
    } catch (err: any) {
      setError('Error fetching data: ' + err.message);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };
  const resetForm = () => {
  setFormData({
    title: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    note: '',
    budgetId: 0,
    categoryId: 0,
    budgetTitle: '',
    name: '',
    userId: 0,
    username: '',
    // expenseId is not part of ExpenseFormData, so omit it
  });
};



const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    if (editingExpense) {
      await expenseAPI.updateExpense({ ...formData, expenseId: editingExpense.expenseId });
    } else {
      // Use the validation endpoint instead
      await expenseAPI.addExpenseWithValidation(formData);
    }
    setShowForm(false);
    setEditingExpense(null);
    resetForm();
    fetchData();
  } catch (err: any) {
    setError('Error saving expense: ' + err.message);
  }
};


  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setFormData({
      title: expense.title,
      amount: expense.amount,
      date: expense.date,
      note: expense.note || '',
      budgetId: expense.budgetId,
      categoryId: expense.categoryId,
      budgetTitle: expense.budgetTitle || '',
      name: expense.name || '',
      userId: expense.userId,
      username: expense.username
    });
    setShowForm(true);
  };

//   const handleDelete = async (id: number) => {
//   if (window.confirm('Are you sure you want to delete this expense?')) {
//     try {
//       await expenseAPI.deleteExpense(id);
//       fetchData();
//       // Optional: Show success message
//       setError(''); // Clear any previous errors
//     } catch (err: any) {
//       console.error('Delete error:', err);
      
//       // More specific error messages
//       if (err.response?.status === 403) {
//         setError('You do not have permission to delete this expense.');
//       } else if (err.response?.status === 404) {
//         setError('Expense not found.');
//       } else {
//         setError('Error deleting expense: ' + (err.response?.data?.message || err.message));
//       }
//     }
//   }
// };

const [isDeleting, setIsDeleting] = useState<number | null>(null);

const handleDelete = async (id: number) => {
  if (window.confirm('Are you sure you want to delete this expense?')) {
    setIsDeleting(id);
    try {
      await expenseAPI.deleteExpense(id);
      fetchData();
    } catch (err: any) {
      setError('Error deleting expense: ' + err.message);
    } finally {
      setIsDeleting(null);
    }
  }
};
  const handleCancel = () => {
    setShowForm(false);
    setEditingExpense(null);
    resetForm();
  };

  const filteredExpenses = expenses.filter(expense => {
    if (filter.budgetId && expense.budgetId !== parseInt(filter.budgetId)) return false;
    if (filter.categoryId && expense.categoryId !== parseInt(filter.categoryId)) return false;
    if (filter.month) {
      const expenseMonth = new Date(expense.date).getMonth() + 1;
      if (expenseMonth !== parseInt(filter.month)) return false;
    }
    if (filter.year) {
      const expenseYear = new Date(expense.date).getFullYear();
      if (expenseYear !== parseInt(filter.year)) return false;
    }
    return true;
  });

  const totalAmount = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const currentMonthTotal = expenses
    .filter(e => new Date(e.date).getMonth() === new Date().getMonth() && 
                 new Date(e.date).getFullYear() === new Date().getFullYear())
    .reduce((sum, e) => sum + e.amount, 0);

  if (loading) {
    return (
      <BaseLayout title="Expenses Management">
        <div className="page-content">
          <div className="loading">Loading expenses...</div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout title="Expenses Management">
      <div className="page-content">
        <div className="expenses-container">
          <div className="expenses-header">
            <h1>Expense Management</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn-primary"
            >
              + Add New Expense
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {/* Summary Cards */}
          <div className="summary-cards">
            <div className="summary-card">
              <div className="card-icon">💰</div>
              <div className="card-content">
                <h4>Total Expenses</h4>
                <p className="amount">${totalAmount.toFixed(2)}</p>
                <p className="period">{filteredExpenses.length} transactions</p>
              </div>
            </div>
            
            <div className="summary-card">
              <div className="card-icon">📅</div>
              <div className="card-content">
                <h4>This Month</h4>
                <p className="amount">${currentMonthTotal.toFixed(2)}</p>
                <p className="period">Current month total</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="filters-section">
            <h3>Filters</h3>
            <div className="filters-grid">
              <div className="filter-group">
                <label>Budget</label>
                <select 
                  value={filter.budgetId} 
                  onChange={(e) => setFilter({...filter, budgetId: e.target.value})}
                >
                  <option value="">All Budgets</option>
                  {budgets.map(budget => (
                    <option key={budget.budgetId} value={budget.budgetId}>
                      {budget.budgetTitle}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Category</label>
                <select 
                  value={filter.categoryId} 
                  onChange={(e) => setFilter({...filter, categoryId: e.target.value})}
                >
                  <option value="">All Categories</option>
                  {categories.map(category => (
                    <option key={category.categoryId} value={category.categoryId}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Month</label>
                <select 
                  value={filter.month} 
                  onChange={(e) => setFilter({...filter, month: e.target.value})}
                >
                  <option value="">All Months</option>
                  <option value="1">January</option>
                  <option value="2">February</option>
                  <option value="3">March</option>
                  <option value="4">April</option>
                  <option value="5">May</option>
                  <option value="6">June</option>
                  <option value="7">July</option>
                  <option value="8">August</option>
                  <option value="9">September</option>
                  <option value="10">October</option>
                  <option value="11">November</option>
                  <option value="12">December</option>
                </select>
              </div>

              <div className="filter-group">
                <label>Year</label>
                <select 
                  value={filter.year} 
                  onChange={(e) => setFilter({...filter, year: e.target.value})}
                >
                  <option value="2023">2023</option>
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                </select>
              </div>
            </div>
          </div>

          {showForm && (
            <div className="expense-form-container">
              <h2>{editingExpense ? 'Edit Expense' : 'Add New Expense'}</h2>
              <form onSubmit={handleSubmit} className="expense-form">
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="title">Title *</label>
                    <input
                      type="text"
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required
                      placeholder="e.g., Grocery shopping, Dinner out, etc."
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="amount">Amount ($) *</label>
                    <input
                      type="number"
                      id="amount"
                      value={formData.amount}
                      onChange={(e) => setFormData({...formData, amount: Number(e.target.value)})}
                      required
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="date">Date *</label>
                    <input
                      type="date"
                      id="date"
                      value={formData.date}
                      onChange={(e) => setFormData({...formData, date: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="budgetId">Budget *</label>
                    <select
                      id="budgetId"
                      value={formData.budgetId}
                      onChange={(e) => setFormData({...formData, budgetId: Number(e.target.value)})}
                      required
                    >
                      <option value="">Select Budget</option>
                      {budgets.map(budget => (
                        <option key={budget.budgetId} value={budget.budgetId}>
                          {budget.budgetTitle} (${budget.amount})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="categoryId">Category *</label>
                    <select
                      id="categoryId"
                      value={formData.categoryId}
                      onChange={(e) => setFormData({...formData, categoryId: Number(e.target.value)})}
                      required
                    >
                      <option value="">Select Category</option>
                      {categories.map(category => (
                        <option key={category.categoryId} value={category.categoryId}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="note">Notes</label>
                    <input
                      type="text"
                      id="note"
                      value={formData.note}
                      onChange={(e) => setFormData({...formData, note: e.target.value})}
                      placeholder="Optional notes"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={handleCancel} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    {editingExpense ? 'Update Expense' : 'Add Expense'}
                  </button>
                </div>
              </form>
            </div>
          )}

          <div className="expenses-list">
            <div className="list-header">
              <h3>Expense History</h3>
              <span className="total-count">{filteredExpenses.length} expenses</span>
            </div>

            {filteredExpenses.length === 0 ? (
              <div className="empty-state">
                <h3>No expenses found</h3>
                <p>{Object.values(filter).some(f => f) ? 'Try changing your filters' : 'Add your first expense to get started!'}</p>
              </div>
            ) : (
              <div className="expenses-table">
                <div className="table-header">
                  <span>Date</span>
                  <span>Description</span>
                  <span>Category</span>
                  <span>Budget</span>
                  <span>Amount</span>
                  <span>Actions</span>
                </div>
                
                {filteredExpenses.map(expense => (
                  <div key={expense.expenseId} className="expense-item">
                    <span className="expense-date">
                      {new Date(expense.date).toLocaleDateString()}
                    </span>
                    <span className="expense-title">{expense.title}</span>
                    <span className="expense-category">{expense.name || 'No category'}</span>
                    <span className="expense-budget">{expense.budgetTitle || 'No budget'}</span>
                    <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                    <div className="expense-actions">
                      <button 
                        onClick={() => handleEdit(expense)}
                        className="btn-secondary"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDelete(expense.expenseId)}
                        className="btn-danger"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </BaseLayout>
  );
};

export default Expenses;