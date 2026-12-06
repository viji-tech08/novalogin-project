
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(
    sessionStorage.getItem("user") || "null"
  );

  const handleLogout = () => {
    sessionStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="dashboard-container">
        <h2>Please login first.</h2>
        <button onClick={() => navigate("/")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">

      <nav className="dashboard-nav">
        <div className="brand">
          <div className="brand-icon">N</div>
          <span>NovaLogin</span>
        </div>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </nav>

      <div className="dashboard-content">

        <div className="dashboard-welcome">
          <span className="small-heading">
            PERSONAL DASHBOARD
          </span>

          <h1>
            Welcome back, {user.name}! 👋
          </h1>

          <p>
            You have successfully logged into NovaLogin.
          </p>
        </div>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <span>👤</span>
            <h3>My Profile</h3>
            <p>{user.name}</p>
          </div>

          <div className="dashboard-card">
            <span>✉️</span>
            <h3>Email Address</h3>
            <p>{user.email}</p>
          </div>

          <div className="dashboard-card">
            <span>✓</span>
            <h3>Account Status</h3>
            <p>Login Successful</p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
