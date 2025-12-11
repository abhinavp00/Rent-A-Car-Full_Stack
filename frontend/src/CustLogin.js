import React, { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import "./CustLogin.css";
import axios from "axios";

function OwnerLogin() {
  const navigate = useNavigate();
  const BASE_URL = "http://127.0.0.1:8000/api/customer/";
  const [username, setUsername] = useState("");
  const [pass, setPass] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(BASE_URL, {
        params: { username: username }
      });

      const user = res.data.find(
        (u) => u.cust_name === username && u.cpass === pass
      );

      if (user) {
          localStorage.setItem("customer", JSON.stringify(user));
        alert("Customer Login Successful");
        navigate("/mainhome");
      } else {
        alert("Invalid Username or Password!");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="owner-login-container">
      <div className="owner-login-card">
        <h2 className="owner-login-title">
          Customer Login
          <sub>Rent-A-Car</sub>
        </h2>

        <hr />

        <form className="owner-login-form" onSubmit={handleLogin}>
          <label className="owner-label">Username:</label>
          <input
            type="text"
            placeholder="Enter Your Username"
            className="owner-input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label className="owner-label">Password:</label>
          <input
            type="password"
            placeholder="Enter Your Password"
            className="owner-input"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />

          <button type="submit" className="owner-login-btn">
            Login
          </button><brr>
          </brr>
           <p className="login-p">"New Customer..!? Set up your Ride now!"</p>
        <Link className="nav-link" to="/custreg">Register as Customer</Link>
        </form>
      </div>
    </div>
  );
}

export default OwnerLogin;
