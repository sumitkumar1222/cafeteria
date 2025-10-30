import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import { Coffee, User, ShoppingCart, Menu, X, LogOut, Settings } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ cartItems = [] }) => {
  const { user, logout } = useAuth();
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    addNotification('Successfully logged out!', 'success');
    navigate('/');
    setIsMenuOpen(false);
  };

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <Link to="/" className="navbar-brand">
            <Coffee size={32} />
            <span>CafeHub</span>
          </Link>

          <div className="navbar-links">
            <Link to="/menu" className="nav-link">Menu</Link>
            <Link to="/about" className="nav-link">About</Link>
            <Link to="/locations" className="nav-link">Locations</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
            {user && <Link to="/orders" className="nav-link">My Orders</Link>}
            {user?.role === 'admin' && <Link to="/admin" className="nav-link">Admin</Link>}
          </div>

          <div className="navbar-actions">
            <button 
              className="notification-test-btn"
              onClick={() => addNotification('Test notification working!', 'success')}
              title="Test Notification"
            >
              🔔
            </button>
            {user && (
              <Link to="/cart" className="cart-link">
                <ShoppingCart size={20} />
                {cartItemCount > 0 && <span className="cart-badge">{cartItemCount}</span>}
              </Link>
            )}
            
            {user ? (
              <div className="user-menu">
                <button className="user-button">
                  <User size={20} />
                  <span>{user.name}</span>
                </button>
                <div className="user-dropdown">
                  <Link to="/profile" className="dropdown-item">
                    <User size={16} />
                    Profile
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="dropdown-item">
                      <Settings size={16} />
                      Admin Panel
                    </Link>
                  )}
                  <button onClick={handleLogout} className="dropdown-item">
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-secondary">Login</Link>
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
              </div>
            )}

            <button 
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            <Link to="/menu" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              Menu
            </Link>
            <Link to="/about" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              About
            </Link>
            <Link to="/locations" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              Locations
            </Link>
            <Link to="/contact" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
              Contact
            </Link>
            {user && (
              <Link to="/orders" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                My Orders
              </Link>
            )}
            {user?.role === 'admin' && (
              <Link to="/admin" className="mobile-link" onClick={() => setIsMenuOpen(false)}>
                Admin Panel
              </Link>
            )}
            {user ? (
              <button onClick={handleLogout} className="mobile-link">
                Logout
              </button>
            ) : (
              <div className="mobile-auth">
                <Link to="/login" className="btn btn-secondary" onClick={() => setIsMenuOpen(false)}>
                  Login
                </Link>
                <Link to="/register" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;