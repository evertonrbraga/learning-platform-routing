import { Link, useLocation } from "react-router-dom";

function NotFound() {
  const location = useLocation();

  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>

      <div className="not-found-info">
        <p>
          <strong>Requested URL:</strong> {location.pathname}
        </p>
        <p>
          <strong>Full Path:</strong> {location.pathname}
          {location.search}
        </p>
      </div>

      <div className="not-found-actions">
        <Link to="/" className="button">
          Go Home
        </Link>
        <Link to="/courses" className="button">
          Browse Courses
        </Link>
        <button
          onClick={() => window.history.back()}
          className="button secondary"
        >
          Go Back
        </button>
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>404 fallback route with wildcard path (*)</li>
          <li>useLocation hook to access current route information</li>
          <li>Browser history navigation with window.history.back()</li>
          <li>Fallback routing for unmatched paths</li>
        </ul>
      </div>
    </div>
  );
}

export default NotFound;
