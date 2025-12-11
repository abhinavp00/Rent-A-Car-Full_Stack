import { Link, Route, Routes, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import OwnerLogin from "./OwnerLogin";
import Home from "./Home";
import Oprofile from "./Oprofile";
import AddCar from "./AddCar";
import CustReg from "./CustReg";
import CustLogin from "./CustLogin";
import CustHome from "./CustHome";
import Cprofile from "./Cprofile";
import BookedCars from "./BookedCars";
import AdminLogin from "./AdminLogin";
import AdminDashBoard from "./AdminDashBord";
import AdminOwners from "./AdminOwner";
import AdminCustomers from "./AdminCustomer";
import MainHome from "./MainHome";
import OwnerViewCar from "./OwnerViewCar";
import Payment from "./Payment";
import PaymentSuccess from "./PaymentSuccess";

function Registration() {
  const [formData, setFormData] = useState({
    username: "",
    phone_number: "",
    address: "",
    password: "",
    opass: "",
    name: "",
    email: "",
  });

  const BASE_URL = "http://127.0.0.1:8000/api/owner/";
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.opass) {
      alert("Password does not Match..!");
      return;
    }

    const dataToSend = { ...formData };
    delete dataToSend.opass;

    axios
      .post(BASE_URL, dataToSend)
      .then(() => {
        alert("Registered successfully!");
        navigate("/ownerlogin");
      })
      .catch((err) => {
        console.log("backend error:", err.response?.data);
        alert(JSON.stringify(err.response?.data));
      });
  };  // <<< FIXED — this closing brace was missing!

  return (
    <div className="reg-container">
      <div className="reg-card">
        <h1 className="reg-title">
          OWNER REGISTRATION  
          <sub>Rent-A-Car</sub>
        </h1>

        <form className="reg-form" onSubmit={handleSubmit}>
          <label>Name:</label>
          <input 
            type="text"
            name="name"
            placeholder="Enter Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Username:</label>
          <input
            type="text"
            name="username"
            placeholder="Enter Your Brand Name"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <label>Email:</label>
          <input 
            type="email"
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>City:</label>
          <input
            type="text"
            name="address"
            placeholder="Enter Your City"
            value={formData.address}
            onChange={handleChange}
            required
          />

          <label>Phone Number:</label>
          <input
            type="text"
            name="phone_number"
            placeholder="Enter Your Number"
            value={formData.phone_number}
            onChange={handleChange}
            required
          />

          <label>Password:</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            name="opass"
            placeholder="Re-Enter Your Password"
            value={formData.opass}
            onChange={handleChange}
            required
          />

          <button className="btn-primary" type="submit">
            Sign Up
          </button>

          <button
            className="btn-secondary"
            type="button"
            onClick={() => navigate("/ownerlogin")}
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/reg" element={<Registration />} />
      <Route path="/ownerlogin" element={<OwnerLogin />} />
      <Route path="/home" element={<Home />} />
      <Route path="/oprofile" element={<Oprofile />} />
      <Route path="/addcar" element={<AddCar />} />
      <Route path="/custreg" element={<CustReg />} />
      <Route path="/cutlogin" element={<CustLogin />} />
      <Route path="/" element={<CustHome />} />
      <Route path="/custhome" element={<CustHome />} />
      <Route path="/cprofile" element={<Cprofile />} />
      <Route path="/bookedcar" element={<BookedCars />} />
      <Route path="/admin-dashboard" element={<AdminDashBoard />} />
      <Route path="/adminowner" element={<AdminOwners />} />
      <Route path="/admincust" element={<AdminCustomers />} />
      <Route path="/mainhome" element={<MainHome/>}/>
      <Route path="/ownerview" element={<OwnerViewCar/>}/>
      <Route path="/payment" element={<Payment/>}/>
      <Route path="/payment-success" element={<PaymentSuccess/>}/>
    </Routes>
  );
}

export default App;
