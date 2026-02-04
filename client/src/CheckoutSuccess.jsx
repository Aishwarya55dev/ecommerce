import { useEffect } from "react";
import axios from "axios";
import "./CheckoutSuccess.css";

export default function CheckoutSuccess() {
  const email = localStorage.getItem("email");

  useEffect(() => {
    axios.post("http://localhost:3001/checkout", { email });
  }, [email]);

  return (
    <div className="checkout-success-page">
      <div className="checkout-success-card">
        <h2>Payment Successful 🎉</h2>
        <p>Your order has been placed successfully.</p>
        <button
          className="checkout-success-btn"
          onClick={() => (window.location.href = "/home")}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}
