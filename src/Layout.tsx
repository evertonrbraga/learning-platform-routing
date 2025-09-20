import { Outlet, Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";

function Layout() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="layout">
      <header className="header">
        <nav className="nav">
          <div className="nav-brand">
            <Link to="/">Learning Platform</Link>
          </div>

          <ul className="nav-links">
            <li>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses">Courses</NavLink>
            </li>
            <li>
              <NavLink to="/search">Search</NavLink>
            </li>

            {isAuthenticated ? (
              <>
                <li>
                  <NavLink to="/app/dashboard">Dashboard</NavLink>
                </li>
                <li>
                  <NavLink to="/app/profile">Profile</NavLink>
                </li>
                <li>
                  <span>Welcome, {user?.name}</span>
                  <button onClick={handleLogout}>Logout</button>
                </li>
              </>
            ) : (
              <li>
                <NavLink to="/login">Login</NavLink>
              </li>
            )}
          </ul>
        </nav>
      </header>

      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
