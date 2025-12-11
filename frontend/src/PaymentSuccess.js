import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./PaymentSuccess.css";

function PaymentSuccess() {
  const navigate = useNavigate();
  const [car, setCar] = useState(null);

  useEffect(() => {
    const savedCar = JSON.parse(localStorage.getItem("selectedCar"));
    setCar(savedCar);
  }, []);

  if (!car) {
    return (
      <div className="success-container">
        <h1>No Booking Found</h1>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  return (
    <div className="success-container">
      <h1 className="success-title">Payment Successful 🎉</h1>

      <div className="success-card">
        <img src={car.image} alt={car.model} className="success-image" />

        <div className="success-details">
          <h2>{car.brand} {car.model}</h2>
          <p><strong>Color:</strong> {car.color}</p>
          <p><strong>Seats:</strong> {car.seats}</p>
          <p><strong>Year:</strong> {car.year}</p>
          <p><strong>Price:</strong> ₹{car.price}</p>

          <hr />

          <p><strong>Payment Method:</strong> {car.paymentMethod || "Card / UPI / COD"}</p>
          <p><strong>Booking Date:</strong> {new Date().toLocaleString()}</p>
        </div>
      </div>

      <button className="back-btn" onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
}

export default PaymentSuccess;
