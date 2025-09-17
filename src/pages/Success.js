import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const { username } = location.state || "Unknown";

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Success</h2>
        <p>{username} logged in successfully!</p>
        <button
          className="dashboard-button"
          onClick={() => navigate("/dashboard")}
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
}

export default Success;
