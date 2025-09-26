// import React, { useState, useEffect } from 'react';
// import { Budget, BudgetFormData } from '../../types/budget';
// import './Budgets.css';

// interface BudgetFormProps {
//   budget?: Budget | null;
//   onSubmit: (data: BudgetFormData) => void;
//   onCancel: () => void;
// }

// // Month mapping to convert between name and number
// const monthNames = [
//   'January', 'February', 'March', 'April', 'May', 'June',
//   'July', 'August', 'September', 'October', 'November', 'December'
// ];

// const BudgetForm: React.FC<BudgetFormProps> = ({ budget, onSubmit, onCancel }) => {
//   const [formData, setFormData] = useState<BudgetFormData>({
//     budgetTitle: '',
//     amount: 0,
//     year: new Date().getFullYear(),
//     month: new Date().getMonth() + 1 // Current month as number (1-12)
//   });

//   const [selectedMonthName, setSelectedMonthName] = useState<string>(
//     monthNames[new Date().getMonth()]
//   );

//   useEffect(() => {
//     if (budget) {
//       setFormData({
//         budgetTitle: budget.budgetTitle,
//         amount: budget.amount,
//         year: budget.year,
//         month: budget.month
//       });
//       // Convert month number to name for display
//       setSelectedMonthName(monthNames[budget.month - 1] || 'January');
//     }
//   }, [budget]);

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
//     const { name, value } = e.target;
    
//     if (name === 'monthName') {
//       // Handle month selection from dropdown (name to number conversion)
//       const monthNumber = monthNames.indexOf(value) + 1;
//       setSelectedMonthName(value);
//       setFormData(prev => ({
//         ...prev,
//         month: monthNumber
//       }));
//     } else {
//       setFormData(prev => ({
//         ...prev,
//         [name]: name === 'amount' ? parseFloat(value) || 0 : 
//                 name === 'year' ? parseInt(value) || new Date().getFullYear() : value
//       }));
//     }
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     onSubmit(formData);
//   };

//   const currentYear = new Date().getFullYear();
//   const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

//   return (
//     <div className="budget-form-container">
//       <h2>{budget ? 'Edit Budget' : 'Create New Budget'}</h2>
      
//       <form onSubmit={handleSubmit} className="budget-form">
//         <div className="form-group">
//           <label htmlFor="budgetTitle">Budget Title *</label>
//           <input
//             type="text"
//             id="budgetTitle"
//             name="budgetTitle"
//             value={formData.budgetTitle}
//             onChange={handleChange}
//             required
//             placeholder="e.g., Groceries, Rent, Entertainment, etc."
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="amount">Amount ($) *</label>
//           <input
//             type="number"
//             id="amount"
//             name="amount"
//             value={formData.amount}
//             onChange={handleChange}
//             required
//             min="0"
//             step="0.01"
//             placeholder="0.00"
//           />
//         </div>

//         <div className="form-row">
//           <div className="form-group">
//             <label htmlFor="monthName">Month *</label>
//             <select
//               id="monthName"
//               name="monthName"
//               value={selectedMonthName}
//               onChange={handleChange}
//               required
//             >
//               {monthNames.map(month => (
//                 <option key={month} value={month}>{month}</option>
//               ))}
//             </select>
//           </div>

//           <div className="form-group">
//             <label htmlFor="year">Year *</label>
//             <select
//               id="year"
//               name="year"
//               value={formData.year}
//               onChange={handleChange}
//               required
//             >
//               {years.map(year => (
//                 <option key={year} value={year}>{year}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="form-actions">
//           <button type="button" onClick={onCancel} className="btn-secondary">
//             Cancel
//           </button>
//           <button type="submit" className="btn-primary">
//             {budget ? 'Update Budget' : 'Create Budget'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default BudgetForm;


import React, { useState, useEffect } from 'react';
import { Budget, BudgetFormData } from '../../types/budget';
import './Budgets.css';

interface BudgetFormProps {
  budget?: Budget | null;
  onSubmit: (data: BudgetFormData) => void;
  onCancel: () => void;
}

// Month mapping to convert between name and number
const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const BudgetForm: React.FC<BudgetFormProps> = ({ budget, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<BudgetFormData>({
    budgetTitle: '',
    amount: 0,
    year: new Date().getFullYear(),
    month: new Date().getMonth() + 1 // Current month as number (1-12)
  });

  const [selectedMonthName, setSelectedMonthName] = useState<string>(
    monthNames[new Date().getMonth()]
  );

  useEffect(() => {
    if (budget) {
      setFormData({
        budgetTitle: budget.budgetTitle || '',
        amount: budget.amount || 0,
        year: budget.year || new Date().getFullYear(),
        month: budget.month || new Date().getMonth() + 1
      });
      // Convert month number to name for display
      const monthIndex = (budget.month || 1) - 1;
      setSelectedMonthName(monthNames[monthIndex] || 'January');
    }
  }, [budget]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    if (name === 'monthName') {
      // Handle month selection from dropdown (name to number conversion)
      const monthNumber = monthNames.indexOf(value) + 1;
      setSelectedMonthName(value);
      setFormData(prev => ({
        ...prev,
        month: monthNumber
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: name === 'amount' ? parseFloat(value) || 0 : 
                name === 'year' ? parseInt(value) || new Date().getFullYear() : value
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ensure all required fields have values
    const submitData: BudgetFormData = {
      budgetTitle: formData.budgetTitle || '',
      amount: formData.amount || 0,
      year: formData.year || new Date().getFullYear(),
      month: formData.month || new Date().getMonth() + 1
    };
    
    onSubmit(submitData);
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);

  return (
    <div className="budget-form-container">
      <h2>{budget ? 'Edit Budget' : 'Create New Budget'}</h2>
      
      <form onSubmit={handleSubmit} className="budget-form">
        <div className="form-group">
          <label htmlFor="budgetTitle">Budget Title *</label>
          <input
            type="text"
            id="budgetTitle"
            name="budgetTitle"
            value={formData.budgetTitle}
            onChange={handleChange}
            required
            placeholder="e.g., Monthly Salary, Gifts, Freelance, etc."
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Amount ($) *</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            placeholder="0.00"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="monthName">Month *</label>
            <select
              id="monthName"
              name="monthName"
              value={selectedMonthName || ''} // Ensure not null
              onChange={handleChange}
              required
            >
              <option value="">Select Month</option>
              {monthNames.map(month => (
                <option key={month} value={month}>{month}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="year">Year *</label>
            <select
              id="year"
              name="year"
              value={formData.year || ''} // Ensure not null
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              {years.map(year => (
                <option key={year} value={year}>{year}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            {budget ? 'Update Budget' : 'Create Budget'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BudgetForm;