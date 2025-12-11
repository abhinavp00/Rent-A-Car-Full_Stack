import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./AdminDashBoard.css";
import AboutUs from "./AboutUs";
import axios from "axios";

function AdminDashBoard() {

  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [cars, setCars] = useState([]);
  const [showAboutUs, setShowAboutUs] = useState(false);

  const BASE_URL = "http://127.0.0.1:8000/api/car/";

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get(BASE_URL);
        setCars(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCars();
  }, []);

  const filteredCars = cars.filter((car) =>
    car.brand.toLowerCase().includes(search.toLowerCase()) ||
    car.model.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-dashboard">

      {/* NAVBAR */}
      <nav className="admin-nav">
        <div className="admin-nav-inner">

          <h1 className="admin-brand">
            Rent-A-Car
            <sub className="admin-sub">Admin Panel</sub>
          </h1>

          <ul className="admin-menu">
            <li><Link className="admin-menu-link" to="#">Dashboard</Link></li>

            <li
              onMouseEnter={() => setShowAboutUs(true)}
              onMouseLeave={() => setShowAboutUs(false)}
              className="admin-menu-link"
              style={{ position: "relative" }}
            >
              About Us
              {showAboutUs && (
                <div className="admin-about-popup">
                  <AboutUs />
                </div>
              )}
            </li>

            <li><Link className="admin-menu-link" to="/adminowner">Owners</Link></li>
            <li><Link className="admin-menu-link" to="/admincust">Customers</Link></li>
            <li><Link className="admin-menu-link" to="/custhome">Home</Link> </li>
          </ul>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="admin-hero">
        <div className="admin-hero-overlay"></div>

        <div className="admin-hero-content">
          <input
            type="text"
            placeholder="Search Cars..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="admin-search"
          />

          <h1 className="admin-hero-title">Welcome Back, Admin</h1>
          <p className="admin-hero-subtitle">
            Your management suite is ready.
          </p>
        </div>
      </header>
    </div>
  );
}

export default AdminDashBoard;
