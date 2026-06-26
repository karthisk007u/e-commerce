import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/orders.css';

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const token = localStorage.getItem('librarySystemToken');
  const userId = localStorage.getItem('librarySystemUserId');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/orders/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setOrders(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, userId, navigate]);

  const getTrackingProgress = (status) => {
    const stages = [
      'pending',
      'confirmed',
      'processing',
      'shipped',
      'at_hub',
      'out_for_delivery',
      'delivered',
    ];
    const index = stages.indexOf(status);
    return ((index + 1) / stages.length) * 100;
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Order Pending',
      confirmed: 'Order Confirmed',
      processing: 'Being Processed',
      shipped: 'Shipped',
      at_hub: 'At Distribution Hub',
      out_for_delivery: 'Out for Delivery',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    };
    return labels[status] || status;
  };

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {error && <div className="error-banner">{error}</div>}

      {orders.length === 0 ? (
        <div className="empty-state">
          <h2>No orders yet</h2>
          <p>Start shopping to place your first order</p>
          <Link to="/products" className="start-shopping">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <div>
                  <h3>Order #{order._id.slice(-8)}</h3>
                  <p className="order-date">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="order-meta">
                  <span className={`status status-${order.status}`}>
                    {getStatusLabel(order.status)}
                  </span>
                  <span className="total">${order.totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${getTrackingProgress(order.status)}%` }}
                />
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div key={item.productId} className="item">
                    {item.image && <img src={item.image} alt={item.productName} className="item-image" />}
                    <div className="item-info">
                      <span className="item-name">{item.productName}</span>
                      <span className="item-qty">x{item.quantity}</span>
                    </div>
                    <span className="item-price">${item.price.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.currentHub && order.currentHub.name && (
                <div className="current-location">
                  📍 Current Location: {order.currentHub.name} - {order.currentHub.location}
                </div>
              )}

              <div className="order-footer">
                <p>
                  Shipping to: {order.shippingAddress.city}, {order.shippingAddress.state}
                </p>
                <div className="action-buttons">
                  <Link to={`/order-tracking/${order._id}`} className="track-btn">
                    📍 Track Order
                  </Link>
                  <Link to={`/order-confirmation/${order._id}`} className="view-details">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
