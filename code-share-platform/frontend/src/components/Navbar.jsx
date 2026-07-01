import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Navbar = () => {
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/files', label: 'Transfer' },
    { path: '/convert', label: 'Convert' },
    { path: '/pdf-tools', label: 'PDF Tools' },
    { path: '/code', label: 'Code' },
    { path: '/about', label: 'About' },
  ];

  return (
    <nav className="navbar animate-slideUp">
      <Link to="/" className="navbar-brand">
        ✦ CodeDrop
      </Link>

      {/* Mobile toggle */}
      <button
        className="navbar-toggle"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle menu"
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <div className={`navbar-links ${mobileOpen ? 'navbar-links-open' : ''}`}>
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </Link>
        ))}

        <div className="navbar-divider" />

        {isAuthenticated ? (
          <>
            <Link
              to="/dashboard"
              className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Dashboard
            </Link>
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="nav-link"
              style={{ background: 'none', cursor: 'pointer', border: 'none', fontFamily: 'inherit' }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`nav-link ${location.pathname === '/login' ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="btn-primary"
              style={{ padding: '8px 18px', fontSize: '0.82rem', textDecoration: 'none', borderRadius: 'var(--radius-sm)' }}
              onClick={() => setMobileOpen(false)}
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
