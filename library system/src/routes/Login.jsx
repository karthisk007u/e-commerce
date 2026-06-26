import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const LOGIN_ENDPOINT = 'http://localhost:5000/api/auth/logi';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailIsValid = email.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordIsValid = password.trim().length >= 6;
  const formIsValid = emailIsValid && passwordIsValid;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ email: true, password: true });
    setError('');

    if (!formIsValid) {
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        LOGIN_ENDPOINT,
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      const token = response?.data?.token;
      if (!token) {
        throw new Error('Invalid server response, token missing.');
      }

      localStorage.setItem('librarySystemToken', token);
      localStorage.setItem('librarySystemEmail', response.data.email);
      localStorage.setItem('librarySystemUserId', response.data.userId);
      if (rememberMe) {
        localStorage.setItem('librarySystemRememberMe', 'true');
      } else {
        localStorage.removeItem('librarySystemRememberMe');
      }

      navigate('/home');
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || 'Unable to login. Please check credentials and try again.');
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
          <h1>Welcome back</h1>
          <p>Sign in to access your library dashboard and manage books, members, and loans.</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit} noValidate>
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

          <div className="form-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
            <Link className="text-link" to="/forgot-password">
              Forgot password?
            </Link>
          </div>

          {error && <div className="api-error">{error}</div>}

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>

          <p className="form-footer">
            Don't have an account? <Link className="text-link" to="/signup">Sign Up</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
