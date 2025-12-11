import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function BookedCars() {
  const [bookedCars, setBookedCars] = useState([]);
  const [owners, setOwners] = useState([]);
  const navigate = useNavigate();

  // Load booked cars from localStorage
  useEffect(() => {
    const cars = JSON.parse(localStorage.getItem("bookedCars")) || [];
    setBookedCars(cars);
  }, []);

  // Fetch owners
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/owner/")
      .then((res) => res.json())
      .then((data) => setOwners(data))
      .catch((err) => console.error(err));
  }, []);

  const getOwnerNumber = (ownerId) => {
    const owner = owners.find((o) => o.id === ownerId);
    return owner ? owner.phone_number : "Unavailable";
  };

  // 🚀 NEW: Save selected car before going to payment page
  const handlePayment = (car) => {
    localStorage.setItem("selectedCar", JSON.stringify(car));
    navigate("/payment");
  };

  // Remove a booked car
  const removeCar = (id) => {
    const updated = bookedCars.filter((car) => car.id !== id);
    setBookedCars(updated);
    localStorage.setItem("bookedCars", JSON.stringify(updated));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Booked Cars</h1>

      {bookedCars.length === 0 && <p>No cars booked yet!</p>}

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {bookedCars.map((car) => (
          <div
            key={car.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "300px",
              borderRadius: "10px",
              boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={car.image}
              alt={car.model}
              style={{ width: "100%", height: "200px", borderRadius: "8px" }}
            />

            <h3>
              {car.brand} {car.model}
            </h3>

            <p>Color: {car.color}</p>
            <p>Seats: {car.seats}</p>
            <p>Year: {car.year}</p>
            <p>Price per day: {car.price}₹</p>

            <p style={{ fontWeight: "bold", marginTop: "10px" }}>
              For Booking:
            </p>

            <p>
              Owner Number:{" "}
              <strong style={{ color: "green" }}>
                {getOwnerNumber(car.owner)}
              </strong>
            </p>

            <button
              className="btn btn-success"
              style={{ marginRight: "10px" }}
              onClick={() => handlePayment(car)}  // ← Corrected
            >
              confirm-Payment
            </button>

            <button
              className="btn btn-danger"
              onClick={() => removeCar(car.id)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookedCars;
