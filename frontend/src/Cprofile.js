import React from "react";
import { Link } from "react-router-dom";
import "./Cprofile.css";

function Cprofile() {
  // read logged user from localStorage
  const customer = JSON.parse(localStorage.getItem("customer"));
  console.log(customer);

  return (
    <div className="card">

      <h1 className="card-header">Customer Profile</h1>

      <hr style={{ borderColor: "white" }} />
      <hr style={{ borderColor: "white" }} />

      <label className="card-item">Username:</label><br />
      <strong>{customer?.cust_name}</strong><br /><br />

      <label className="card-item">Phone Number:</label><br />
      <strong>{customer?.phone}</strong><br /><br />

      <label className="card-item">City:</label><br />
      <strong>{customer?.place}</strong><br /><br />

      <Link className="card-link" to="/mainhome">
        <h1 style={{ color: "#FFD700", marginTop: "20px", textAlign: "center" }}>
          Go Back
        </h1>
      </Link>

    </div>
  );
}

export default Cprofile;
