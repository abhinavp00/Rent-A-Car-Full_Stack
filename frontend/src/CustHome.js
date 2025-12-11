import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Home.css";
import "./CustHome.css";
import AboutUs from "./AboutUs";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const [cars, setCars] = useState([]);
  const BASE_URL = "http://127.0.0.1:8000/api/car/";

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await axios.get(BASE_URL);
        const approvedCars = res.data.filter(
          (car) => car.owner_is_approved === true
        );
        setCars(approvedCars);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCars();
  }, []);

  const filteredCars = cars.filter(
    (car) =>
      car.brand.toLowerCase().includes(search.toLowerCase()) ||
      car.model.toLowerCase().includes(search.toLowerCase())
  );

  const [showAboutUs, setShowAboutUs] = useState(false);

  
  const [showCars, setShowCars] = useState(false);

  useEffect(() => {
    const customer = JSON.parse(localStorage.getItem("customer"));

    if (!customer) {
      setShowCars(false); 
    }
  }, []);

  const handleShowCars = () => {
    const customer = JSON.parse(localStorage.getItem("customer"));

    if (!customer) {
      alert("Please login as Customer to view available Cars!");
      setShowCars(false);
      navigate("/cutlogin");
      return;
    }
    alert("Please login as Customer to view available Cars!")
  
    setShowCars(false);
    
  };


  const handleBook = (car) => {
    const customer = JSON.parse(localStorage.getItem("customer"));

    if (!customer) {
      alert("Please Login as Customer to book a car!");
      navigate("/cutlogin");
      return;
    }

    const bookedCars = JSON.parse(localStorage.getItem("bookedCars")) || [];

    const cleanCar = {
      id: car.id,
      brand: car.brand,
      model: car.model,
      color: car.color,
      seats: car.seats,
      year: car.year,
      price: car.price,
      image: car.image,
      owner: car.owner,
    };

    if (!bookedCars.find((c) => c.id === cleanCar.id)) {
      bookedCars.push(cleanCar);
      localStorage.setItem("bookedCars", JSON.stringify(bookedCars));

      alert(`${car.brand} ${car.model} added to cart successfully!`);
      navigate("/bookedcar");
    } else {
      alert("This car is already booked!");
    }
    return ;
  };

  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top px-4 premium-nav">
        <div className="container-fluid">
          <h1 className="brand-text">
            Rent-A-Car <sub className="brand-sub">Anywhere Starts Here</sub>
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
              <li className="nav-item">
                <a className="nav-link active" href="#">
                  Home
                </a>
              </li>

              <li
                className="nav-item"
                onMouseEnter={() => setShowAboutUs(true)}
                onMouseLeave={() => setShowAboutUs(false)}
              >
                <a className="nav-link" href="#">
                  About Us
                </a>
                {showAboutUs && (
                  <div className="aboutus-popup">
                    <AboutUs />
                  </div>
                )}
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/ownerlogin">
                  Add Cars
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/cutlogin">
                Customer <sub>Login</sub>
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/admin">
                  Admin
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/cprofile">
                  Profile
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search Your Dream Car..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <h1 className="hero-title">Your Adventure Starts With The Right Ride</h1>

          <p className="hero-subtitle">Luxury • Comfort • Performance</p>
        </div>
      </header>

      <hr />

      <section className="car-section">
        <h1
          className="car-title"
          style={{ cursor: "pointer" }}
          onClick={handleShowCars}
        >
          Pick Your Ride..!
        </h1>

        {showCars && (
          <div className="car-grid">
            {filteredCars.map((car) => (
              <div key={car.id} className="car-card">
                <img
                  src={car.image}
                  alt={car.model}
                  className="car-img"
                  style={{ width: "500px", height: "300px" }}
                />

                <h3>
                  {car.brand} {car.model}
                </h3>
                <p>
                  Color: <strong>{car.color}</strong>
                </p>
                <p>
                  Seats: <strong>{car.seats}</strong>
                </p>
                <p>
                  Year: <strong>{car.year}</strong>
                </p>
                <p>
                  Price per day: <strong>{car.price}₹</strong>
                </p>

                <button className="book-btn" onClick={() => handleBook(car)}>
                  Add To Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h2 className="footer-logo">Rent-A-Car</h2>
            <p className="footer-about">
              Reliable, affordable, and hassle-free car rentals for your
              journeys...
            </p>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Support</h3>
            <ul className="footer-list">
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Terms & Conditions</a>
              </li>
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Customer Service</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3 className="footer-title">Contact Us</h3>
            <ul className="footer-list">
              <li>📞 +91 98765 43210</li>
              <li>✉️ support@rentacar.com</li>
              <li>📍 Kochi, Kerala, India</li>
            </ul>

            <div className="footer-social">
              <a href="#">🌐</a>
              <a href="#">📘</a>
              <a href="#">📸</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          © 2025 Rent-A-Car. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;
