import React, { useState, useEffect } from 'react';
import { budgetAPI } from '../../services/budgetApi';
import { Budget } from '../../types/budget';
import BudgetForm from './BudgetForm';
import './Budgets.css';
import BaseLayout from '../Common/BaseLayout';

// Helper function to convert month number to name
const getMonthName = (monthNumber: number): string => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[monthNumber - 1] || 'Unknown';
};

const Budgets: React.FC = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingBudget, setEditingBudget] = useState<Budget | null>(null);

  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      const data = await budgetAPI.getAllBudgets();
      setBudgets(data);
    } catch (err: any) {
      setError('Error fetching budgets: ' + err.message);
      console.error('Error fetching budgets:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddBudget = async (budgetData: any) => {
    try {
      await budgetAPI.addBudget(budgetData);
      setShowForm(false);
      fetchBudgets(); // Refresh the list
    } catch (err: any) {
      setError('Error adding budget: ' + err.message);
      console.error('Error adding budget:', err);
    }
  };

  const handleEditBudget = async (budgetData: any) => {
    if (!editingBudget) return;
    
    try {
      await budgetAPI.updateBudget(editingBudget.budgetId, budgetData);
      setEditingBudget(null);
      fetchBudgets(); // Refresh the list
    } catch (err: any) {
      setError('Error updating budget: ' + err.message);
      console.error('Error updating budget:', err);
    }
  };

  const handleDeleteBudget = async (id: number) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this budget? This action cannot be undone.'
  );
  if (!confirmDelete) return;

  try {
    const token = localStorage.getItem('token'); // adjust if you store token elsewhere
    const resp = await fetch(`http://localhost:8083/budget/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,  
      },
    });

    if (!resp.ok) {
      throw new Error(`Failed to delete budget: ${resp.status}`);
    }

    // Update UI only after backend confirms
    setBudgets((prev: Budget[]) =>
      prev.filter((budget: Budget) => budget.budgetId !== id)
    );
  } catch (error) {
    console.error('Error deleting budget:', error);
    alert('Error deleting budget. Please try again.');
  }
};


  if (loading) {
    return (
      <BaseLayout title="Budget Management">
        <div className="page-content">
          <div className="loading-spinner">Loading budgets...</div>
        </div>
      </BaseLayout>
    );
  }

  return (
    <BaseLayout >
      <div className="page-content">
        <div className="budgets-container">
          <div className="budgets-header">
            <h1>Budget Management</h1>
            <button 
              onClick={() => setShowForm(true)} 
              className="btn-primary"
            >
              + Add New Budget
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {(showForm || editingBudget) && (
            <BudgetForm
              budget={editingBudget}
              onSubmit={editingBudget ? handleEditBudget : handleAddBudget}
              onCancel={() => {
                setShowForm(false);
                setEditingBudget(null);
              }}
            />
          )}

          <div className="budgets-list">
            <h2>Your Budgets</h2>
            {budgets.length === 0 ? (
              <p>No budgets found. Create your first budget to get started! 🎯</p>
            ) : (
              <div className="budgets-grid">
                {budgets.map(budget => (
                  <div key={budget.budgetId} className="budget-item">
                    <div className="budget-info">
                      <h3>{budget.budgetTitle}</h3>
                      <p className="budget-amount">${budget.amount.toFixed(2)}</p>
                      <p className="budget-period">
                        {getMonthName(budget.month)} {budget.year}
                      </p>
                    </div>
                    <div className="budget-actions">
                      <button 
                        onClick={() => setEditingBudget(budget)}
                        className="btn-secondary"
                      >
                        Edit
                      </button>
                      <button 
                        onClick={() => handleDeleteBudget(budget.budgetId)}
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

export default Budgets;

function setListings(arg0: (prev: any) => any) {
  throw new Error('Function not implemented.');
}
