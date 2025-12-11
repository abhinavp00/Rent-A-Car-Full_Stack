// BookedCars.js
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./OwnerViewCar.css";

function OwnerViewCar() {
  const navigate = useNavigate();
  const [bookedCars, setBookedCars] = useState([]);
  const [isOwner, setIsOwner] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const customer = JSON.parse(localStorage.getItem("customer"));
    const owner = JSON.parse(localStorage.getItem("owner"));
    const allBooked = JSON.parse(localStorage.getItem("bookedCars")) || [];

    if (customer) {
      setIsOwner(false);
      const myBookings = allBooked.filter((b) => b.customer_id === customer.id);
      setBookedCars(myBookings);
      setLoading(false);
    } else if (owner) {
      setIsOwner(true);
      const ownerBookings = allBooked.filter((b) => b.owner === owner.id);
      setBookedCars(ownerBookings);
      setLoading(false);
    } else {
      alert("Please login first!");
      navigate("/");
    }
  }, [navigate]);

  const removeCar = (id) => {
    const updated = bookedCars.filter((car) => car.id !== id);
    setBookedCars(updated);
    localStorage.setItem("bookedCars", JSON.stringify(updated));
  };

  if (loading)
    return <p style={{ textAlign: "center", color: "#fff" }}>Loading...</p>;

  if (bookedCars.length === 0)
    return <p style={{ textAlign: "center", color: "#fff" }}>No booked cars.</p>;

  return (
    <div className="bookedcars-container">
      <h1 className="bookedcars-title">
        {isOwner ? "Bookings for Your Cars" : "Customer Booked Cars"}
      </h1>

      <div className="bookedcars-grid">
        {bookedCars.map((car) => (
          <div key={car.id} className="bookedcar-card">
            <img src={car.image} alt={car.model} className="bookedcar-img" />
            <h3>
              {car.brand} {car.model}
            </h3>
            <p>Color: <strong>{car.color}</strong></p>
            <p>Seats: <strong>{car.seats}</strong></p>
            <p>Year: <strong>{car.year}</strong></p>
            <p>Price per day: <strong>{car.price}₹</strong></p>

            {!isOwner && (
              <>
                <p>Booked On: <strong>{new Date(car.date).toLocaleString()}</strong></p>
                
              </>
            )}

            
              <>
                <p>Booked By: <strong>{car.customer_name}</strong></p>
                <p>Customer Phone: <strong>{car.customer_phone}</strong></p>
              </>
            
          </div>
        ))}
      </div>
    </div>
  );
}

export default OwnerViewCar;
