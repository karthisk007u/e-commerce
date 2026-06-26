import { Link } from 'react-router-dom';

function ForgotPassword() {
  return (
    <div className="page-shell home-shell">
      <div className="glass-card small-card">
        <h1>Forgot Password</h1>
        <p>Need help recovering your account? Add your password reset flow here.</p>
        <Link className="text-link" to="/login">
          Back to login
        </Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
