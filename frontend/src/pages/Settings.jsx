
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

function Settings() {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="settings-page">
        <h2>Please login to view your settings.</h2>
        <Link to="/login">Login</Link>
      </div>
    );
  }

  return (
    <main className="settings-page">
      <div className="settings-card">
        <p className="settings-eyebrow">YOUR ACCOUNT</p>
        <h1>Account Settings</h1>
        <p>Manage and view your DailyMart account details.</p>

        <div className="settings-details">
          <div>
            <span>Full Name</span>
            <strong>{user.name}</strong>
          </div>

          <div>
            <span>Email Address</span>
            <strong>{user.email}</strong>
          </div>

          <div>
            <span>Account Type</span>
            <strong>{user.role || "User"}</strong>
          </div>
        </div>

        <Link to="/" className="settings-home-link">
          Back to Home
        </Link>
      </div>
    </main>
  );
}

export default Settings;
