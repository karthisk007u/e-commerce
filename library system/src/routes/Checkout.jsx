import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext.jsx';
import '../styles/checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useContext(CartContext);
  const token = localStorage.getItem('librarySystemToken');
  const userId = localStorage.getItem('librarySystemUserId');

  const [formData, setFormData] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('Credit/Debit Card');
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    bankName: '',
    upiId: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!token) {
    navigate('/login');
    return null;
  }

  if (cart.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate('/products')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePaymentChange = (e) => {
    setPaymentMethod(e.target.value);
    setPaymentData({
      cardNumber: '',
      cardName: '',
      expiry: '',
      cvv: '',
      bankName: '',
      upiId: '',
    });
  };

  const handlePaymentInput = (e) => {
    const { name, value } = e.target;
    setPaymentData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!paymentMethod) {
      setError('Please select a payment method.');
      setLoading(false);
      return;
    }

    if (paymentMethod === 'Credit/Debit Card' && paymentData.cardNumber.length < 12) {
      setError('Please enter a valid card number.');
      setLoading(false);
      return;
    }

    if (paymentMethod === 'UPI' && paymentData.upiId.trim().length < 5) {
      setError('Please enter a valid UPI ID.');
      setLoading(false);
      return;
    }

    const paymentDetails = {
      provider:
        paymentMethod === 'Credit/Debit Card'
          ? 'Card'
          : paymentMethod === 'Net Banking'
          ? paymentData.bankName || 'Net Banking'
          : paymentMethod === 'UPI'
          ? 'UPI'
          : 'Cash on Delivery',
      cardLastDigits:
        paymentMethod === 'Credit/Debit Card'
          ? paymentData.cardNumber.slice(-4)
          : undefined,
      bankName: paymentMethod === 'Net Banking' ? paymentData.bankName : undefined,
      upiId: paymentMethod === 'UPI' ? paymentData.upiId : undefined,
      transactionId: paymentMethod === 'Cash on Delivery' ? undefined : `PAY-${Date.now()}`,
    };

    try {
      const orderData = {
        userId,
        items: cart.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        totalPrice: cartTotal,
        shippingAddress: formData,
        paymentMethod,
        paymentDetails,
      };

      const response = await axios.post('http://localhost:5000/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      clearCart();
      navigate(`/order-confirmation/${response.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const totalWithTax = cartTotal * 1.1;

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-container">
        <div className="checkout-form">
          <h2>Shipping Address</h2>

          {error && <div className="error-banner">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Street Address *</label>
                <input
                  type="text"
                  name="street"
                  value={formData.street}
                  onChange={handleChange}
                  required
                  placeholder="123 Main Street"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                  placeholder="New York"
                />
              </div>

              <div className="form-group">
                <label>State/Province *</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                  placeholder="NY"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Zip Code *</label>
                <input
                  type="text"
                  name="zip"
                  value={formData.zip}
                  onChange={handleChange}
                  required
                  placeholder="10001"
                />
              </div>

              <div className="form-group">
                <label>Country *</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  required
                  placeholder="United States"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group full-width">
                <label>Payment Method *</label>
                <select value={paymentMethod} onChange={handlePaymentChange}>
                  <option value="Credit/Debit Card">Credit/Debit Card</option>
                  <option value="Net Banking">Net Banking</option>
                  <option value="UPI">UPI</option>
                  <option value="Cash on Delivery">Cash on Delivery</option>
                </select>
              </div>
            </div>

            {paymentMethod === 'Credit/Debit Card' && (
              <>
                <div className="form-row">
                  <div className="form-group">
                    <label>Cardholder Name</label>
                    <input
                      type="text"
                      name="cardName"
                      value={paymentData.cardName}
                      onChange={handlePaymentInput}
                      placeholder="Name on card"
                    />
                  </div>
                  <div className="form-group">
                    <label>Card Number</label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={paymentData.cardNumber}
                      onChange={handlePaymentInput}
                      placeholder="1234 5678 9012 3456"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiry"
                      value={paymentData.expiry}
                      onChange={handlePaymentInput}
                      placeholder="MM/YY"
                    />
                  </div>
                  <div className="form-group">
                    <label>CVV</label>
                    <input
                      type="password"
                      name="cvv"
                      value={paymentData.cvv}
                      onChange={handlePaymentInput}
                      placeholder="123"
                    />
                  </div>
                </div>
              </>
            )}

            {paymentMethod === 'Net Banking' && (
              <div className="form-row">
                <div className="form-group full-width">
                  <label>Bank Name</label>
                  <input
                    type="text"
                    name="bankName"
                    value={paymentData.bankName}
                    onChange={handlePaymentInput}
                    placeholder="Bank name"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'UPI' && (
              <div className="form-row">
                <div className="form-group full-width">
                  <label>UPI ID</label>
                  <input
                    type="text"
                    name="upiId"
                    value={paymentData.upiId}
                    onChange={handlePaymentInput}
                    placeholder="example@bank"
                  />
                </div>
              </div>
            )}

            <button type="submit" className="place-order-btn" disabled={loading}>
              {loading ? 'Processing...' : 'Place Order'}
            </button>

            <button
              type="button"
              className="continue-shopping-btn"
              onClick={() => navigate('/products')}
            >
              Continue Shopping
            </button>
          </form>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>

          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.productId} className="summary-item">
                <span>{item.productName}</span>
                <span>x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>${(cartTotal * 0.1).toFixed(2)}</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>${totalWithTax.toFixed(2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
