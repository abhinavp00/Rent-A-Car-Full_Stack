import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CustReg.css";

function CustReg() {
  const [custData, setCustData] = useState({
    name: "",
    cust_name: "",
    email: "",
    place: "",
    phone: "",
    cpass: "",
    confirm_password: "",
    car: 1 // default car id or you can make it dynamic
  });

  const BASE_URL = "http://127.0.0.1:8000/api/customer/";
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCustData({ ...custData, [name]: value });
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    // Password confirmation check
    if (custData.cpass !== custData.confirm_password) {
      alert("Passwords do not match!");
      return;
    }

    // Prepare payload
    const payload = {
      name: custData.name,
      cust_name: custData.cust_name,
      email: custData.email,
      place: custData.place,
      phone: custData.phone,
      cpass: custData.cpass,
      car: custData.car
    };

    // Post data to backend
    axios
      .post(BASE_URL, payload)
      .then(() => {
        alert("Customer Registered successfully!");
        navigate("/custlogin");
      })
      .catch((err) => {
        console.error("Error submitting data:", err);
        alert("Registration failed. Please check your inputs.");
      });
  };

  return (
    <div className="custreg-container">
      <div className="custreg-card">
        <h1 className="custreg-title">
          Customer Registration
          <sub>Rent-A-Car</sub>
        </h1>

        <form className="custreg-form" onSubmit={handleSubmit}>
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={custData.name}
            onChange={handleChange}
            required
          />

          <label>Username:</label>
          <input
            type="text"
            name="cust_name"
            value={custData.cust_name}
            onChange={handleChange}
            required
          />

          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={custData.email}
            onChange={handleChange}
            required
          />

          <label>City:</label>
          <input
            type="text"
            name="place"
            value={custData.place}
            onChange={handleChange}
            required
          />

          <label>Phone Number:</label>
          <input
            type="text"
            name="phone"
            value={custData.phone}
            onChange={handleChange}
            required
          />

          <label>Password:</label>
          <input
            type="password"
            name="cpass"
            value={custData.cpass}
            onChange={handleChange}
            required
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            name="confirm_password"
            value={custData.confirm_password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="custreg-btn-primary">
            Sign Up
          </button>

          <button
            type="button"
            className="custreg-btn-secondary"
            onClick={() => navigate("/custlogin")}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustReg;
