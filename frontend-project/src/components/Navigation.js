import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const handleLogout = () => {
    // Clear session/token if exists
    localStorage.removeItem('auth_token');
    window.location.href = '/';
  };

  return (
    <nav className="navbar">
      <ul>
        <li>
          <Link to="/" className={`nav-brand ${isActive('/')}`}>
            <strong>EPMS</strong>
          </Link>
        </li>
        <li>
          <Link to="/employees" className={isActive('/employees')}>
            Employees
          </Link>
        </li>
        <li>
          <Link to="/departments" className={isActive('/departments')}>
            Departments
          </Link>
        </li>
        <li>
          <Link to="/salaries" className={isActive('/salaries')}>
            Salaries
          </Link>
        </li>
        <li>
          <Link to="/reports" className={isActive('/reports')}>
            Reports
          </Link>
        </li>
        <li style={{ marginLeft: 'auto' }}>
          <button className="btn-secondary" onClick={handleLogout} style={{ margin: '8px 0' }}>
            Logout
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
