import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "./useAuth";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Get the intended destination from location state
  const from = location.state?.from?.pathname || "/app/dashboard";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (login(email, password)) {
      navigate(from, { replace: true });
    } else {
      setError("Invalid credentials. Use 'admin' / 'admin' to login.");
    }
  };

  return (
    <div className="page">
      <h1>Login</h1>
      <p>
        Use <strong>admin</strong> / <strong>admin</strong> to login
      </p>

      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label htmlFor="email">Username:</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter 'admin'"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter 'admin'"
            required
          />
        </div>

        {error && <div className="error">{error}</div>}

        <button type="submit" className="button">
          Login
        </button>
      </form>

      <div className="demo-note">
        <strong>Demo Note:</strong> This demonstrates programmatic navigation
        with useNavigate and location state for redirecting after login.
        <br />
        <strong>Credentials:</strong> Username: <code>admin</code>, Password:{" "}
        <code>admin</code>
      </div>
    </div>
  );
}

export default Login;
