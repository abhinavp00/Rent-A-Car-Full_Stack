import { Link } from "react-router-dom";
import "./Oprofile.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Oprofile() {
  const [cars, setCars] = useState([]);
  const [owners, setOwners] = useState([]);

  // Fetch cars
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/car/?owner=1");
        setCars(response.data);
      } catch (error) {
        console.log("Error fetching cars", error);
      }
    };
    fetchCars();
  }, []);

  // Fetch owners
  useEffect(() => {
    const fetchOwners = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/api/owner/");
        setOwners(response.data);
      } catch (err) {
        console.log("Error fetching owner", err);
      }
    };
    fetchOwners();
  }, []);

  return (
    <div className="card">
      
      {/* OWNER DETAILS */}
      {owners.map((own) => (
        <div key={own.id}>
          <h1 className="card-header">Owner Profile</h1>

          <hr style={{ borderColor: "whitesmoke" }} />

          <label className="card-item">Username:</label><br />
          <strong>{own.username}</strong><br /><br />

          <label className="card-item">Phone Number:</label><br />
          <strong>{own.phone_number}</strong><br /><br />

          <label className="card-item">City:</label><br />
          <strong>{own.address}</strong><br /><br />

          <hr style={{ borderColor: "wheat" }} />
        </div>
      ))}

      {/* CAR LIST */}
      <h2 style={{ color: "#ffbf00ff", marginTop: "25px" }}>Your Cars</h2>

      {cars.length === 0 ? (
        <p style={{ color: "white" }}>No Car Added Yet..!</p>
      ) : (
        cars.map((car) => (
          <div key={car.id} className="car-item">
            <img
              src={car.image}
              alt="car"
              style={{ width: "100%", borderRadius: "10px", marginTop: "10px" }}
            />

            <p><strong>Brand:</strong> {car.brand}</p>
            <p><strong>Model:</strong> {car.model}</p>
            <p><strong>Color:</strong> {car.color}</p>
            <p><strong>Seats:</strong> {car.seats}</p>
            <p><strong>Year:</strong> {car.year}</p>
            <p><strong>Price:</strong> {car.price}</p>

            <hr style={{ borderColor: "wheat" }} />
          </div>
        ))
      )}

      <Link className="card-link" to="/addcar">
        <h1>ADD CAR</h1>
      </Link>

    </div>
  );
}

export default Oprofile;
