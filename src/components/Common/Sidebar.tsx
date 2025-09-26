import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

// Icons (you can replace with actual icon imports or SVG)
const DashboardIcon = () => <span>📊</span>;
const ExpensesIcon = () => <span>💸</span>;
const BudgetsIcon = () => <span>💰</span>;
const CategoriesIcon = () => <span>📂</span>;
const LogoutIcon = () => <span>🚪</span>;
const CollapseIcon = () => <span>◀</span>;
const ExpandIcon = () => <span>▶</span>;

interface SidebarProps {
  onToggle?: (collapsed: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onToggle }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', name: 'Dashboard', icon: <DashboardIcon /> },
    { path: '/expenses', name: 'Expenses', icon: <ExpensesIcon /> },
    { path: '/budgets', name: 'Budgets', icon: <BudgetsIcon /> },
    { path: '/categories', name: 'Categories', icon: <CategoriesIcon /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  const toggleSidebar = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    if (onToggle) {
      onToggle(newState);
    }
  };

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''}`}>
      <div className="sidebar-header">
        {!isCollapsed && <h3 style={{color:'cyan'}}>Money MIA</h3>}
        <button className="toggle-btn" onClick={toggleSidebar}>
          {isCollapsed ? <ExpandIcon /> : <CollapseIcon />}
        </button>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={location.pathname === item.path ? 'active' : ''}
                title={isCollapsed ? item.name : ''}
              >
                <span className="icon">{item.icon}</span>
                {!isCollapsed && <span className="label">{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button 
          onClick={handleLogout} 
          className="logout-btn"
          title={isCollapsed ? "Logout" : ""}
        >
          <span className="icon"><LogoutIcon /></span>
          {!isCollapsed && <span className="label">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;