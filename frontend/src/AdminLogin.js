import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username === "Admin" && pass === "12345") {
      navigate("/admin-dashboard");
    } else {
      setError("Invalid Admin Credentials!");
    }
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-card">
        <h2 className="admin-login-title">
          Admin Login
          <sub>Rent-A-Car</sub>
        </h2>

        <hr />

        {error && <p className="error-msg">{error}</p>}

        <form className="admin-login-form" onSubmit={handleLogin}>
          <label className="admin-label">Username:</label>
          <input
            type="text"
            placeholder="Enter Admin Username"
            className="admin-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label className="admin-label">Password:</label>
          <input
            type="password"
            placeholder="Enter Password"
            className="admin-input"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <button type="submit" className="admin-login-btn">
            Login
          </button><br/>
          <br/>
          


        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
