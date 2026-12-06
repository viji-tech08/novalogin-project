
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Email validation
    if (!email.trim() || !password) {
      setError("Please fill in all fields");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Please enter a valid email address");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/api/login",
        {
          email: email.trim(),
          password: password,
        }
      );

      if (response.data.success) {
        sessionStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to connect to server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-left">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>NovaLogin</span>
        </div>

        <div className="left-content">
          <span className="welcome-tag">WELCOME BACK</span>

          <h1>
            Your journey to
            <br />
            something <span>great</span>
            <br />
            starts here.
          </h1>

          <p>
            Sign in to access your personal dashboard
            and continue your journey with NovaLogin.
          </p>

          <div className="features">
            <div>✓ Simple and secure access</div>
            <div>✓ Your personal dashboard</div>
            <div>✓ Easy to use experience</div>
          </div>
        </div>

        <p className="copyright">
          © 2026 NovaLogin. All rights reserved.
        </p>
      </div>

      <div className="login-right">
        <div className="login-card">

          <div className="mobile-brand">
            <div className="brand-icon">N</div>
            <span>NovaLogin</span>
          </div>

          <div className="form-heading">
            <span className="small-heading">ACCOUNT ACCESS</span>
            <h2>Welcome back!</h2>
            <p>Please enter your details to sign in.</p>
          </div>

          <form onSubmit={handleLogin}>

            <div className="input-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <div className="error-message">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="login-button"
              disabled={loading}
            >
              {loading ? "Signing in..." : "Sign In →"}
            </button>

          </form>

          <div className="demo-info">
            <strong>Demo Login Credentials</strong>
            <p>Email: viji@gmail.com</p>
            <p>Password: 123456</p>
          </div>

          <p className="form-footer">
            New to NovaLogin? This is a demo project.
          </p>

        </div>
      </div>

    </div>
  );
}

export default Login;
