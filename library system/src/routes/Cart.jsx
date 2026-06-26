import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext.jsx';
import '../styles/cart.css';

function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useContext(CartContext);
  const token = localStorage.getItem('librarySystemToken');

  const handleCheckout = () => {
    if (!token) {
      navigate('/login');
      return;
    }
    navigate('/checkout');
  };

  if (cart.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Start shopping to add items to your cart</p>
          <Link to="/products" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.productId} className="cart-item">
              <img src={item.image} alt={item.productName} />

              <div className="item-details">
                <h3>{item.productName}</h3>
                <p className="item-price">${item.price.toFixed(2)}</p>
              </div>

              <div className="item-quantity">
                <button
                  onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.productId, parseInt(e.target.value) || 1)
                  }
                  min="1"
                />
                <button onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                  +
                </button>
              </div>

              <div className="item-total">${(item.price * item.quantity).toFixed(2)}</div>

              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.productId)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h2>Order Summary</h2>

          <div className="summary-row">
            <span>Subtotal ({cart.length} items)</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row">
            <span>Tax</span>
            <span>${(cartTotal * 0.1).toFixed(2)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>${(cartTotal * 1.1).toFixed(2)}</span>
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            {token ? 'Proceed to Checkout' : 'Login to Checkout'}
          </button>

          <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
            Continue Shopping
          </button>

          <button className="clear-cart-btn" onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
