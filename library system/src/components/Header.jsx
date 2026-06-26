import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import '../styles/header.css';

function Header() {
  const navigate = useNavigate();
  const { cartCount } = useContext(CartContext);
  const token = localStorage.getItem('librarySystemToken');
  const email = localStorage.getItem('librarySystemEmail');

  const handleLogout = () => {
    localStorage.removeItem('librarySystemToken');
    localStorage.removeItem('librarySystemEmail');
    localStorage.removeItem('librarySystemRememberMe');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/products" className="logo">
          📚 jeshrick
        </Link>

        <nav className="nav-menu">
          <Link to="/products">Shop</Link>
          {token && <Link to="/orders">My Orders</Link>}
          {token && <Link to="/profile">Profile</Link>}
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link">
            🛒 Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {token ? (
            <div className="user-menu">
              <span className="user-email">{email || 'User'}</span>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="login-link">
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
