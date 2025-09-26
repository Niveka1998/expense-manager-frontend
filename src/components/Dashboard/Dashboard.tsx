import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import { budgetAPI } from '../../services/budgetApi';
import { expenseAPI } from '../../services/expenseApi';
import { removeToken } from '../../services/auth';
import { User} from '../../types';
import { Budget } from '../../types/budget';
import { Expense } from '../../types/expense';
import Sidebar from '../Common/Sidebar';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [stats, setStats] = useState({
    totalExpenses: 0,
    remainingBudget: 0,
    activeCategories: 0,
    monthlyExpenses: 0,
    totalBudget: 0
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch user info
      const userInfo = await authAPI.getUserInfo();
      setUser(userInfo);
      
      // Fetch budgets
      const budgetsData = await budgetAPI.getAllBudgets();
      setBudgets(budgetsData);
      
      // Fetch expenses
      const expensesData = await expenseAPI.getAllExpenses();
      setExpenses(expensesData);
      
      // Calculate statistics
      calculateStats(budgetsData, expensesData);
      
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (budgets: Budget[], expenses: Expense[]) => {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();
    
    // Filter current month budgets and expenses
    const currentMonthBudgets = budgets.filter(
      budget => budget.month === currentMonth && budget.year === currentYear
    );
    
    const currentMonthExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate.getMonth() + 1 === currentMonth && 
             expenseDate.getFullYear() === currentYear;
    });
    
    // Calculate totals
    const totalBudget = currentMonthBudgets.reduce((total, budget) => total + budget.amount, 0);
    const totalExpenses = currentMonthExpenses.reduce((total, expense) => total + expense.amount, 0);
    const remainingBudget = totalBudget - totalExpenses;
    
    // Calculate unique categories
    const uniqueCategories = new Set(expenses.map(expense => expense.categoryId)).size;

    setStats({
      totalExpenses,
      remainingBudget: Math.max(0, remainingBudget), // Don't show negative
      activeCategories: uniqueCategories,
      monthlyExpenses: totalExpenses,
      totalBudget
    });
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      removeToken();
      window.location.href = '/login';
    }
  };

  // Helper function to get current month name
  const getCurrentMonthName = () => {
    return new Date().toLocaleString('default', { month: 'long' });
  };

  // Helper function to format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <Sidebar />
        <div className="dashboard-content">
          <div className="loading">Loading dashboard data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-content">
        <div className="dashboard-header">
          <h1>DASHBOARD</h1>
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
        
        {user && (
          <div className="user-info">
            <h2>Welcome back, {user.email}! 👋</h2>
            <div className="user-details">
              <span className="user-detail text-black">📧 {user.username}</span>
              <span className="user-detail text-black">🆔 ID: {user.userId}</span>
              <span className="user-detail text-black">📅 {getCurrentMonthName()} {new Date().getFullYear()}</span>
            </div>
          </div>
        )}
        
        <div className="dashboard-main">
          <h3>Financial Overview</h3>
          <div className="summary-cards">
            <div className="summary-card income-card">
              <div className="card-icon">💰</div>
              <div className="card-content">
                <h4>Total Budget</h4>
                <p className="amount">{formatCurrency(stats.totalBudget)}</p>
                <p className="period">This Month</p>
              </div>
            </div>
            
            <div className="summary-card expense-card">
              <div className="card-icon">💸</div>
              <div className="card-content">
                <h4>Total Expenses</h4>
                <p className="amount">{formatCurrency(stats.totalExpenses)}</p>
                <p className="period">This Month</p>
              </div>
            </div>
            
            <div className="summary-card remaining-card">
              <div className="card-icon">✅</div>
              <div className="card-content">
                <h4>Remaining</h4>
                <p className="amount">{formatCurrency(stats.remainingBudget)}</p>
                <p className="period">Available</p>
              </div>
            </div>
            
            <div className="summary-card categories-card">
              <div className="card-icon">📂</div>
              <div className="card-content">
                <h4>Categories</h4>
                <p className="amount">{stats.activeCategories}</p>
                <p className="period">Active</p>
              </div>
            </div>
          </div>

          {/* Recent Expenses Section */}
          <div className="recent-section">
            <h3>Recent Expenses</h3>
            {expenses.length === 0 ? (
              <p className="empty-state">No expenses recorded yet. Add your first expense!</p>
            ) : (
              <div className="expenses-list">
                {expenses.slice(0, 5).map(expense => (
                  <div key={expense.expenseId} className="expense-item">
                    <div className="expense-info">
                      <h4>{expense.title}</h4>
                      <p className="expense-amount">{formatCurrency(expense.amount)}</p>
                      <p className="expense-date">{new Date(expense.date).toLocaleDateString()}</p>
                      <p className="expense-category">{expense.name}</p>
                    </div>
                    <div className="expense-budget">
                      <span className="budget-tag">{expense.budgetTitle}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="quick-actions">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button className="action-btn primary" onClick={() => window.location.href = '/budgets'}>
                📊 Manage Budgets
              </button>
              <button className="action-btn secondary" onClick={() => window.location.href = '/expenses'}>
                💸 Add Expense
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;