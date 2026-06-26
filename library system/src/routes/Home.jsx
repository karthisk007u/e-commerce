import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-shell home-shell">
      <div className="glass-card small-card">
        <h1>Library Dashboard</h1>
        <p>You're logged in. This placeholder page demonstrates successful navigation after login.</p>
        <Link className="text-link" to="/login">
          Sign out
        </Link>
      </div>
    </div>
  );
}

export default Home;
