import React, { useState } from "react";
import "./Payment.css";
import { useNavigate } from "react-router-dom";

function Payment() {
  const navigate = useNavigate();

  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePayment = (e) => {
    e.preventDefault();

    if (!method) {
      alert("Please select a payment method.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      // --------------------------
      // 1. GET SELECTED CAR
      // --------------------------
      const selectedCar = JSON.parse(localStorage.getItem("selectedCar"));

      if (selectedCar) {
        // --------------------------
        // 2. ADD PAYMENT DETAILS
        // --------------------------
        const bookedCar = {
          ...selectedCar,
          paymentMethod: method,
          bookedDate: new Date().toLocaleString(),
        };

        // --------------------------
        // 3. SAVE INTO HISTORY
        // --------------------------
        const history = JSON.parse(localStorage.getItem("history")) || [];
        history.push(bookedCar);
        localStorage.setItem("history", JSON.stringify(history));

        // --------------------------
        // 4. UPDATE selectedCar FOR SUCCESS PAGE
        // --------------------------
        localStorage.setItem("selectedCar", JSON.stringify(bookedCar));
      }

      alert("Payment Successful! 🎉");

      // --------------------------
      // 5. REDIRECT
      // --------------------------
      navigate("/payment-success");

    }, 2000);
  };

  return (
    <div className="payment-container">
      <h1 className="payment-title">Secure Payment</h1>

      <form className="payment-form" onSubmit={handlePayment}>
        <h3 className="payment-subtitle">Choose Payment Method</h3>

        <div className="payment-methods">
          <label>
            <input
              type="radio"
              name="method"
              value="card"
              onChange={(e) => setMethod(e.target.value)}
            />
            Credit / Debit Card
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="upi"
              onChange={(e) => setMethod(e.target.value)}
            />
            UPI / Google Pay / PhonePe
          </label>

          <label>
            <input
              type="radio"
              name="method"
              value="cod"
              onChange={(e) => setMethod(e.target.value)}
            />
            Cash on Delivery
          </label>
        </div>

        {method === "card" && (
          <div className="card-details">
            <input type="text" placeholder="Cardholder Name" required />
            <input type="text" placeholder="Card Number" required />
            <div className="card-row">
              <input type="text" placeholder="MM/YY" required />
              <input type="text" placeholder="CVV" required />
            </div>
          </div>
        )}

        {method === "upi" && (
          <div className="upi-box">
            <input type="text" placeholder="Enter UPI ID" required />
          </div>
        )}

        <button type="submit" className="pay-btn" disabled={loading}>
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </form>
    </div>
  );
}

export default Payment;
