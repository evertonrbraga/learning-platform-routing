import { Link } from "react-router-dom";
import { useAuth } from "./useAuth";

function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page">
      <h1>Welcome to Learning Platform</h1>
      <p>Master React Router concepts with this basic learning platform.</p>

      {isAuthenticated ? (
        <div>
          <p>You are logged in! Go to your dashboard to continue learning.</p>
          <Link to="/app/dashboard" className="button">
            Go to Dashboard
          </Link>
        </div>
      ) : (
        <div>
          <p>Please log in to access your courses and dashboard.</p>
          <p>
            <strong>Login credentials:</strong> admin / admin
          </p>
          <Link to="/login" className="button">
            Login
          </Link>
        </div>
      )}

      <div className="features">
        <h2>Router Features Demonstrated:</h2>
        <ul>
          <li>Basic routing with BrowserRouter</li>
          <li>Navigation with Link and NavLink</li>
          <li>URL parameters and query parameters</li>
          <li>Nested routing with Outlet</li>
          <li>Programmatic navigation</li>
          <li>Route protection and authentication</li>
          <li>404 handling and redirects</li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
