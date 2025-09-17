import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "../App.css";

function Dashboard() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("User");
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken"));
  const [refreshToken] = useState(localStorage.getItem("refreshToken"));
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showTokens, setShowTokens] = useState(false); // hide tokens by default

  // Fetch user info on mount
  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      try {
        const res = await API.get("/auth/test"); // protected endpoint
        setUsername(res.data.username || "User");
      } catch (err) {
        console.error(err);
        localStorage.clear();
        window.location.href = "/login"; // redirect if token invalid
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Handle refresh token click to generate new access token
  const handleRefreshTokenClick = async () => {
    setLoading(true);
    try {
      const res = await API.post("/auth/refresh-token", { refreshToken });
      const newAccessToken = res.data.accessToken;
      setAccessToken(newAccessToken);
      localStorage.setItem("accessToken", newAccessToken);

      // Redirect to success page after token generation
      navigate("/success", { state: { username } });
    } catch (err) {
      setMessage("Refresh token invalid or expired. Please login again.");
      localStorage.clear();
      window.location.href = "/login";
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>Dashboard</h2>

        <p className="dashboard-welcome">Hello, {username}!</p>

        <button
          className="dashboard-button"
          onClick={() => setShowTokens(!showTokens)}
        >
          {showTokens ? "Hide Tokens" : "Show Tokens"}
        </button>

        {showTokens && (
          <>
            <div>
              <p>Access Token:</p>
              <textarea
                readOnly
                value={accessToken}
                className="dashboard-textarea"
              />
            </div>

            <div>
              <p>Refresh Token (click to generate new access token):</p>
              <textarea
                readOnly
                value={refreshToken}
                onClick={handleRefreshTokenClick}
                className="dashboard-textarea"
              />
            </div>
          </>
        )}

        <div className={loading ? "dashboard-loading" : "dashboard-message"}>
          {loading ? "Loading..." : message}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
