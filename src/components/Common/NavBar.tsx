import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { isAuthenticated, removeToken } from '../../services/auth';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();
  const authenticated = isAuthenticated();

  const handleLogout = () => {
    removeToken();
    window.location.href = '/login';
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">Expense Manager</Link>
      </div>
      <div className="navbar-menu">
        {authenticated ? (
          <>
            <Link 
              to="/dashboard" 
              className={location.pathname === '/dashboard' ? 'active' : ''}
            >
              Dashboard
            </Link>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link 
              to="/login" 
              className={location.pathname === '/login' ? 'active' : ''}
            >
              Login
            </Link>
            <Link 
              to="/signup" 
              className={location.pathname === '/signup' ? 'active' : ''}
            >
              Sign Up
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;