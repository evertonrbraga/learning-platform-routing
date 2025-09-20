import { Link } from "react-router-dom";
import { useAuth } from "./useAuth";

function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Welcome back, {user?.name}!</p>

      <div className="dashboard-content">
        <h2>Quick Actions</h2>
        <div className="action-links">
          <Link to="/courses" className="button">
            Browse Courses
          </Link>
          <Link to="/app/profile" className="button">
            View Profile
          </Link>
          <Link to="/search" className="button">
            Search Content
          </Link>
        </div>

        <h2>Recent Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <h3>Course: React Router Basics</h3>
            <p>Last accessed: 2 hours ago</p>
            <Link to="/course/1">Continue Learning</Link>
          </div>
          <div className="activity-item">
            <h3>Course: Advanced Routing</h3>
            <p>Last accessed: 1 day ago</p>
            <Link to="/course/2">Continue Learning</Link>
          </div>
        </div>
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>Protected routes (this page requires authentication)</li>
          <li>Nested routing (this is inside /app/* routes)</li>
          <li>Navigation with Link components</li>
        </ul>
      </div>
    </div>
  );
}

export default Dashboard;
