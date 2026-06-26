import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/profile.css';

function Profile() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);
  const [profileMessage, setProfileMessage] = useState('');
  const [profileError, setProfileError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  const token = localStorage.getItem('librarySystemToken');
  const userId = localStorage.getItem('librarySystemUserId');

  const handleLogout = () => {
    localStorage.removeItem('librarySystemToken');
    localStorage.removeItem('librarySystemEmail');
    localStorage.removeItem('librarySystemUserId');
    localStorage.removeItem('librarySystemName');
    localStorage.removeItem('librarySystemMobile');
    localStorage.removeItem('librarySystemRememberMe');
    navigate('/login');
  };

  useEffect(() => {
    if (!token || !userId) {
      navigate('/login');
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/users/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setName(response.data.name || '');
        setMobile(response.data.mobile || '');
        setEmail(response.data.email || '');
      } catch (err) {
        setProfileError(err.response?.data?.message || 'Unable to load profile.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, userId, navigate]);

  const handleProfileSave = async () => {
    setProfileError('');
    setProfileMessage('');

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/users/${userId}`,
        { name, mobile, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfileMessage(response.data.message || 'Profile updated successfully.');
      localStorage.setItem('librarySystemName', name);
      localStorage.setItem('librarySystemMobile', mobile);
      localStorage.setItem('librarySystemEmail', email);
    } catch (err) {
      setProfileError(err.response?.data?.message || 'Unable to save profile changes.');
    }
  };

  const handlePasswordChange = async () => {
    setPasswordError('');
    setPasswordSuccess('');

    if (!currentPassword || !newPassword || newPassword !== confirmNewPassword) {
      setPasswordError('Please check your password fields and try again.');
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters long.');
      return;
    }

    try {
      const response = await axios.patch(
        `http://localhost:5000/api/users/${userId}/password`,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setPasswordSuccess(response.data.message || 'Password changed successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } catch (err) {
      setPasswordError(err.response?.data?.message || 'Unable to change password.');
    }
  };

  if (loading) {
    return <div className="profile-page"><div className="loading">Loading profile...</div></div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-card">
        <div className="profile-header">
          <div className="avatar">👤</div>
          <h1>My Account</h1>
        </div>

        <div className="profile-info">
          <div className="info-section">
            <h2>Account Information</h2>
            {profileError && <div className="error-message">{profileError}</div>}
            {profileMessage && <div className="success-message">{profileMessage}</div>}
            <div className="profile-form">
              <div className="field-group">
                <label htmlFor="name">Full Name</label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>

              <div className="field-group">
                <label htmlFor="mobile">Mobile Number</label>
                <input
                  id="mobile"
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="e.g. +1 555 123 4567"
                />
              </div>

              <div className="field-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>

              <button className="save-btn" type="button" onClick={handleProfileSave}>
                Save Profile
              </button>
            </div>
          </div>

          <div className="info-section">
            <h2>Change Password</h2>
            {passwordError && <div className="error-message">{passwordError}</div>}
            {passwordSuccess && <div className="success-message">{passwordSuccess}</div>}
            <div className="profile-form">
              <div className="field-group">
                <label htmlFor="currentPassword">Current Password</label>
                <input
                  id="currentPassword"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                />
              </div>

              <div className="field-group">
                <label htmlFor="newPassword">New Password</label>
                <input
                  id="newPassword"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className="field-group">
                <label htmlFor="confirmNewPassword">Confirm New Password</label>
                <input
                  id="confirmNewPassword"
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <button className="save-btn" type="button" onClick={handlePasswordChange}>
                Change Password
              </button>
            </div>
          </div>

          <div className="info-section">
            <h2>Quick Links</h2>
            <button className="link-btn" onClick={() => navigate('/orders')}>
              📋 My Orders
            </button>
            <button className="link-btn" onClick={() => navigate('/products')}>
              🛍️ Continue Shopping
            </button>
            <button className="link-btn" onClick={() => navigate('/cart')}>
              🛒 View Cart
            </button>
          </div>

          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
