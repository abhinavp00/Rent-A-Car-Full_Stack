import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./AddCar.css";

function AddCar() {
  const navigate = useNavigate();

  // Controlled state for all inputs
  const [carData, setCarData] = useState({
    brand: "",
    model: "",
    image: null,
    color: "",
    seats: "",
    year: "",
    price: "",
  });

  const BASE_URL = "http://127.0.0.1:8000/api/car/";

  // Handle text/file input changes
  const handleChange = (e) => {
    const { name, type, value, files } = e.target;
    setCarData({
      ...carData,
      [name]: type === "file" ? files[0] : value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      // Append fields only if they are not empty
      if (carData.brand) formData.append("brand", carData.brand);
      if (carData.model) formData.append("model", carData.model);
      if (carData.image) formData.append("image", carData.image);
      if (carData.color) formData.append("color", carData.color);
      if (carData.seats) formData.append("seats", Number(carData.seats));
      if (carData.year) formData.append("year", Number(carData.year));
      if (carData.price) formData.append("price", parseFloat(carData.price));

      // Append owner - for now using first OwnerProfile as placeholder
      formData.append("owner", 1); // Replace with logged-in owner ID in future

      // POST request
      const response = await axios.post(BASE_URL, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Car Details Added Successfully!");
      navigate("/home");
    } catch (err) {
      console.error("Error submitting car data:", err.response?.data || err);
      alert("Failed to add car. Check console for details.");
    }
  };

  return (
    <div className="App addcar-wrapper">
      <div className="App-container addcar-card">
        <div className="App-title">
          <h1>Add Your Ride..!</h1>
        </div>

        <div className="App-content">
          <form className="carform" onSubmit={handleSubmit}>
            <label className="item">Brand:</label>
            <input
              type="text"
              name="brand"
              placeholder="Enter the Brand Name"
              value={carData.brand}
              onChange={handleChange}
              required
            />

            <label className="item">Model:</label>
            <input
              type="text"
              name="model"
              placeholder="Enter the Model"
              value={carData.model}
              onChange={handleChange}
              required
            />

            <label className="item">Car Image:</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
            />

            <label className="item">Color:</label>
            <input
              type="text"
              name="color"
              placeholder="Enter the Color Of The Car"
              value={carData.color}
              onChange={handleChange}
              required
            />

            <label className="item">Seats:</label>
            <input
              type="number"
              name="seats"
              placeholder="Enter the Number of Seats"
              value={carData.seats}
              onChange={handleChange}
              required
            />

            <label className="item">Year:</label>
            <input
              type="number"
              name="year"
              placeholder="Enter the Model Year"
              value={carData.year}
              onChange={handleChange}
              required
            />

            <label className="item">Price:</label>
            <input
              type="number"
              step="0.01"
              name="price"
              placeholder="Enter the Price of the Car"
              value={carData.price}
              onChange={handleChange}
              required
            />

            <button type="submit" className="add-btn">
              ADD
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCar;
