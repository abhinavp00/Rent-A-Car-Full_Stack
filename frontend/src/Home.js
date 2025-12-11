import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";
import AboutUs from "./AboutUs";

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const data = [];
  const filteredData = data.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );
  const [showAboutUs, setShowAboutUs] = useState(false);

  return (
    <div className="premium-app">

      <nav className="premium-navbar navbar navbar-expand-lg navbar-dark bg-transparent fixed-top px-4">
        <div className="container-fluid">
          <h1 className="premium-brand-text">
            Rent-A-Car <sub className="premium-brand-sub">Anywhere Starts Here..!</sub><h6 style={{color:"yellowgreen"}}>OWNER PAGE</h6>
          </h1>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>

              <li
                className="nav-item"
                onMouseEnter={() => setShowAboutUs(true)}
                onMouseLeave={() => setShowAboutUs(false)}
              >
                <a className="nav-link" href="#">About Us</a>
                {showAboutUs && (
                  <div className="premium-aboutus-popup"><AboutUs /></div>
                )}
              </li>

              <li className="nav-item"><Link className="nav-link" to="/addcar">ADD CARS</Link></li>
                                          <li className="nav-item"><Link className="nav-link" to="/ownerview">Customer booked Cars</Link></li>
              <li className="nav-item"><Link className="nav-link" to="/oprofile">Profile</Link></li>

              <li className="nav-item"><Link className="nav-link" to="/custhome">LogOut</Link></li>

            </ul>
          </div>
        </div>
      </nav>

      <header className="premium-hero-section">
        <div className="premium-hero-overlay"></div>
        <div className="premium-hero-content">

          <div className="premium-search-box">
            <input
              type="text"
              placeholder="Search Your Dream Car..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="premium-search-input"
            />
          </div>

          <h1 className="premium-hero-title">Your Adventure Starts With The Right Ride</h1>
          <p className="premium-hero-subtitle">Luxury • Comfort • Performance</p>

          <ul className="premium-search-results">
            {filteredData.map((item, index) => (
              <li key={index} className="premium-search-item">{item}</li>
            ))}
          </ul>
        </div>
      </header>

      <footer className="premium-footer">
        <div className="premium-footer-container">
          <div className="premium-footer-section">
            <h2 className="premium-footer-logo">Rent-A-Car</h2>
            <p className="premium-footer-about">Reliable, affordable, and hassle-free car rentals for your journeys...</p>
          </div>

          <div className="premium-footer-section">
            <h3 className="premium-footer-title">Support</h3>
            <ul className="premium-footer-list">
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Customer Service</a></li>
            </ul>
          </div>

          <div className="premium-footer-section">
            <h3 className="premium-footer-title">Contact Us</h3>
            <ul className="premium-footer-list">
              <li>📞 +91 98765 43210</li>
              <li>✉️ support@rentacar.com</li>
              <li>📍 Kochi, Kerala, India</li>
            </ul>

            <div className="premium-footer-social">
              <a href="#">🌐</a>
              <a href="#">📘</a>
              <a href="#">📸</a>
            </div>
          </div>
        </div>

        <div className="premium-footer-bottom">© 2025 Rent-A-Car. All rights reserved.</div>
      </footer>

    </div>
  );
}
export default Home;
