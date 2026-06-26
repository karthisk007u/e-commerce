import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const REGISTER_ENDPOINT = 'http://localhost:5000/api/auth/register';

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({
    name: false,
    mobile: false,
    email: false,
    password: false,
    confirmPassword: false,
  });

  const emailIsValid = email.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordIsValid = password.trim().length >= 6;
  const passwordsMatch = password === confirmPassword && password.length > 0;
  const formIsValid = emailIsValid && passwordIsValid && passwordsMatch;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true, confirmPassword: true });
    setError('');

    if (!formIsValid) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        REGISTER_ENDPOINT,
        { name, mobile, email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const token = response?.data?.token;
      if (!token) {
        throw new Error('Invalid server response, token missing.');
      }

      localStorage.setItem('librarySystemToken', token);
      localStorage.setItem('librarySystemName', response.data.name || '');
      localStorage.setItem('librarySystemMobile', response.data.mobile || '');
      localStorage.setItem('librarySystemEmail', response.data.email);
      localStorage.setItem('librarySystemUserId', response.data.userId);

      navigate('/products');
    } catch (err) {
      console.error('Signup error:', err);
      if (axios.isAxiosError(err)) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Unable to create account. Please try again.'
        );
      } else {
        setError(err.message || 'Unknown error occurred.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell">
      <div className="glass-card">
        <div className="card-intro">
          <h1>Create Account</h1>
          <p>Join us to start shopping and managing your orders.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="form-control">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              placeholder="Your full name"
            />
            {touched.name && !name.trim() && (
              <span className="field-error">Please enter your name.</span>
            )}
          </div>

          <div className="form-control">
            <label htmlFor="mobile">Mobile Number</label>
            <input
              id="mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, mobile: true }))}
              placeholder="e.g. +1 555 123 4567"
            />
          </div>

          <div className="form-control">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
              placeholder="you@example.com"
            />
            {touched.email && !emailIsValid && (
              <span className="field-error">Please enter a valid email address.</span>
            )}
          </div>

          <div className="form-control">
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="toggle-password"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {touched.password && !passwordIsValid && (
              <span className="field-error">Password must be at least 6 characters.</span>
            )}
          </div>

          <div className="form-control">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <div className="password-field">
              <input
                id="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, confirmPassword: true }))}
                placeholder="Confirm your password"
              />
              <button
                type="button"
                className="toggle-password"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {touched.confirmPassword && !passwordsMatch && (
              <span className="field-error">Passwords do not match.</span>
            )}
          </div>

          {error && <div className="api-error">{error}</div>}

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>

          <p className="form-footer">
            Already have an account? <Link className="text-link" to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Signup;
