import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/order-confirmation.css';

function OrderConfirmation() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/orders/${orderId}`);
        setOrder(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load order');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  if (loading) return <div className="loading">Loading order...</div>;
  if (error) return <div className="error-banner">{error}</div>;
  if (!order) return <div className="error-banner">Order not found</div>;

  return (
    <div className="order-confirmation">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <h1>Order Confirmed!</h1>
        <p className="success-message">Thank you for your purchase. Your order has been placed successfully.</p>

        <div className="order-details">
          <div className="detail-row">
            <span>Order ID:</span>
            <span className="value">{order._id}</span>
          </div>

          <div className="detail-row">
            <span>Status:</span>
            <span className={`status status-${order.status}`}>{order.status.toUpperCase()}</span>
          </div>

          <div className="detail-row">
            <span>Payment Method:</span>
            <span className="value">{order.paymentMethod || 'Cash on Delivery'}</span>
          </div>

          <div className="detail-row">
            <span>Payment Status:</span>
            <span className="value">{order.paymentStatus?.toUpperCase() || 'PENDING'}</span>
          </div>

          <div className="detail-row">
            <span>Order Date:</span>
            <span className="value">{new Date(order.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="detail-row">
            <span>Total Amount:</span>
            <span className="value total">${order.totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <div className="order-items">
          <h3>Items Ordered</h3>
          {order.items.map((item) => (
            <div key={item.productId} className="item">
              {item.image && <img src={item.image} alt={item.productName} className="item-image" />}
              <div className="item-info">
                <span className="item-name">{item.productName}</span>
                <span className="item-qty">Qty: x{item.quantity}</span>
              </div>
              <span className="item-total">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="shipping-info">
          <h3>Shipping To</h3>
          <p>
            {order.shippingAddress.street}
            <br />
            {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}
            <br />
            {order.shippingAddress.country}
          </p>
        </div>

        <div className="action-buttons">
          <button className="view-orders-btn" onClick={() => navigate('/orders')}>
            View All Orders
          </button>

          <button className="continue-shopping-btn" onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>

        <p className="confirmation-note">
          A confirmation email has been sent to your registered email address.
        </p>
      </div>
    </div>
  );
}

export default OrderConfirmation;
