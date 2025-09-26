import React from 'react';
import { Budget } from '../../types/budget';
import './Budgets.css';

interface BudgetListProps {
  budgets: Budget[];
  onEdit: (budget: Budget) => void;
  onDelete: (id: number) => void;
}

const BudgetList: React.FC<BudgetListProps> = ({ budgets, onEdit, onDelete }) => {
  if (budgets.length === 0) {
    return (
      <div className="empty-state">
        <p>No budgets found. Create your first budget to get started!</p>
      </div>
    );
  }

  return (
    <div className="budget-list">
      {budgets.map((budget) => (
        <div key={budget.budgetId} className="budget-card">
          <div className="budget-info">
            <h3>{budget.budgetTitle}</h3>
            <p className="budget-amount">${budget.amount.toFixed(2)}</p>
            <p className="budget-period">{budget.month} {budget.year}</p>
            {budget.username && <p className="budget-user">By: {budget.username}</p>}
          </div>
          <div className="budget-actions">
            <button 
              className="btn-edit"
              onClick={() => onEdit(budget)}
            >
              Edit
            </button>
            <button 
              className="btn-delete"
              onClick={() => onDelete(budget.budgetId!)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BudgetList;