import { Routes, Route, Link, NavLink, Outlet } from "react-router-dom";

function Profile() {
  return (
    <div className="page">
      <h1>Profile</h1>
      <p>
        This demonstrates nested routing with tabs using NavLink and Outlet.
      </p>

      <div className="profile-tabs">
        <nav className="tab-nav">
          <NavLink to="/app/profile" end className="tab-link">
            Info
          </NavLink>
          <NavLink to="/app/profile/settings" className="tab-link">
            Settings
          </NavLink>
          <NavLink to="/app/profile/history" className="tab-link">
            History
          </NavLink>
        </nav>

        <div className="tab-content">
          <Outlet />
        </div>
      </div>

      <div className="router-info">
        <h3>Router Concepts Demonstrated:</h3>
        <ul>
          <li>Nested routing with wildcard path (/profile/*)</li>
          <li>Tab navigation with NavLink active states</li>
          <li>Outlet component for nested content</li>
          <li>Index routes for default tab content</li>
        </ul>
      </div>
    </div>
  );
}

function ProfileInfo() {
  return (
    <div className="tab-panel">
      <h2>Profile Information</h2>
      <p>This is the default profile tab (index route).</p>
      <div className="profile-details">
        <p>
          <strong>Name:</strong> John Doe
        </p>
        <p>
          <strong>Email:</strong> john@example.com
        </p>
        <p>
          <strong>Member since:</strong> January 2024
        </p>
      </div>
    </div>
  );
}

function ProfileSettings() {
  return (
    <div className="tab-panel">
      <h2>Account Settings</h2>
      <p>Manage your account preferences and security settings.</p>
      <div className="settings-form">
        <div className="form-group">
          <label>Email Notifications</label>
          <input type="checkbox" defaultChecked />
        </div>
        <div className="form-group">
          <label>Theme</label>
          <select>
            <option>Light</option>
            <option>Dark</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function ProfileHistory() {
  return (
    <div className="tab-panel">
      <h2>Learning History</h2>
      <p>Track your progress and completed lessons.</p>
      <div className="history-list">
        <div className="history-item">
          <h3>React Router Basics</h3>
          <p>Completed: 3/3 lessons</p>
          <span className="status completed">Completed</span>
        </div>
        <div className="history-item">
          <h3>Advanced Routing Patterns</h3>
          <p>Completed: 1/3 lessons</p>
          <span className="status in-progress">In Progress</span>
        </div>
      </div>
    </div>
  );
}

// Export the main Profile component and sub-components
export default Profile;
export { ProfileInfo, ProfileSettings, ProfileHistory };
