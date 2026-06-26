import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import OrderTracking from '../components/OrderTracking.jsx';
import '../styles/order-tracking-detail.css';

function OrderTrackingDetail() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showSupportForm, setShowSupportForm] = useState(false);
  const [supportSubject, setSupportSubject] = useState('');
  const [supportMessage, setSupportMessage] = useState('');
  const [supportError, setSupportError] = useState('');
  const [supportSuccess, setSupportSuccess] = useState('');

  const token = localStorage.getItem('librarySystemToken');

  const handleSupportSubmit = async (e) => {
    e.preventDefault();
    setSupportError('');
    setSupportSuccess('');

    if (!supportSubject.trim() || !supportMessage.trim()) {
      setSupportError('Please fill out both subject and message.');
      return;
    }

    try {
      await axios.post(
        'http://localhost:5000/api/support',
        {
          userId: localStorage.getItem('librarySystemUserId'),
          orderId,
          subject: supportSubject,
          message: supportMessage,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSupportSuccess('Your request has been submitted. Our support team will contact you soon.');
      setSupportSubject('');
      setSupportMessage('');
    } catch (err) {
      setSupportError(err.response?.data?.message || 'Failed to submit support request');
    }
  };

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    const fetchTracking = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/orders/tracking/${orderId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setTrackingData(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load tracking information');
      } finally {
        setLoading(false);
      }
    };

    fetchTracking();
  }, [orderId, token, navigate]);

  if (loading) return <div className="loading">Loading tracking information...</div>;
  if (error) return <div className="error-banner">{error}</div>;
  if (!trackingData) return <div className="error-banner">Tracking information not found</div>;

  return (
    <div className="order-tracking-detail">
      <button className="back-btn" onClick={() => navigate('/orders')}>
        ← Back to Orders
      </button>

      <div className="tracking-header">
        <h1>Order Tracking</h1>
        <div className="order-id">Order #{trackingData.orderId.slice(-8)}</div>
        <div className={`status-badge status-${trackingData.status}`}>
          {trackingData.status.toUpperCase().replace(/_/g, ' ')}
        </div>
      </div>

      <div className="tracking-container">
        <OrderTracking
          tracking={trackingData.tracking}
          status={trackingData.status}
          currentHub={trackingData.currentHub}
          estimatedDelivery={trackingData.estimatedDelivery}
        />

        <div className="shipping-details">
          <h2>Shipping Address</h2>
          <div className="address-box">
            <p>{trackingData.shippingAddress.street}</p>
            <p>
              {trackingData.shippingAddress.city}, {trackingData.shippingAddress.state}{' '}
              {trackingData.shippingAddress.zip}
            </p>
            <p>{trackingData.shippingAddress.country}</p>
          </div>

          <div className="support-section">
            <h3>Need Help?</h3>
            <p>If you have any questions about your order, please contact our support team.</p>
            <div className="support-options">
              <a className="support-link" href="tel:+18001234567">
                📞 Call Support
              </a>
              <a className="support-link" href="mailto:support@librarysystem.com">
                ✉️ Email Support
              </a>
            </div>
            <button className="support-btn" type="button" onClick={() => setShowSupportForm((prev) => !prev)}>
              {showSupportForm ? 'Hide Support Form' : '📨 Send Support Request'}
            </button>
            {showSupportForm && (
              <form className="support-form" onSubmit={handleSupportSubmit}>
                <label>Subject</label>
                <input
                  type="text"
                  value={supportSubject}
                  onChange={(e) => setSupportSubject(e.target.value)}
                  placeholder="Order issue, refund, delivery, etc."
                  required
                />

                <label>Message</label>
                <textarea
                  value={supportMessage}
                  onChange={(e) => setSupportMessage(e.target.value)}
                  placeholder="Describe your issue or question"
                  rows="5"
                  required
                />

                {supportError && <div className="support-error">{supportError}</div>}
                {supportSuccess && <div className="support-success">{supportSuccess}</div>}

                <button type="submit" className="support-submit-btn">
                  Submit Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderTrackingDetail;
