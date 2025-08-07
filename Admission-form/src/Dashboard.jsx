import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./App.css";

const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const name = location.state?.name || "User";

  const handleLogout = () => {
    // Redirect to home page (registration form)
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Welcome, {name}!</h2>
      <p className="success-message">Form successfully submitted ✅</p>
      <button className="form-button" onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
};

export default Dashboard;
