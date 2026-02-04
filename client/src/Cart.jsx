import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const email = localStorage.getItem("email");

  // Fetch cart items
  useEffect(() => {
    if (!email) return;

    axios
      .get(`http://localhost:3001/cart/${email}`)
      .then(res => {
        setCartItems(res.data.items || []);
      })
      .catch(err => console.error(err));
  }, [email]);
  const removeItem = async (name) => {
  try {
    const res = await axios.post("http://localhost:3001/api/cart/remove", {
      email,
      name,
    });
    setCartItems(res.data.items);
  } catch (err) {
    console.error(err);
  }
};
  // Remove item
  /*const removeItem = (name) => {
    axios
      .post("http://localhost:3001/remove", { email, name })
      .then(res => setCartItems(res.data.items))
      .catch(err => console.error(err));
  };*/
  // Stripe checkout
  const handleCheckout = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/stripe/create-checkout-session",
        { email }
      );

      window.location.href = res.data.url;
    } catch (err) {
      console.error(err);
      alert("Checkout failed");
    }
  };

  // ✅ FIX: total was missing (this caused blank page)
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                <span className="cart-item-name">
                  {item.name} (x{item.qty})
                </span>

                <span className="cart-item-price">
                  ₹{item.price * item.qty}
                </span>
                <button onClick={() => removeItem(item.name)}> Remove </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

/*import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Cart.css";


const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const email = localStorage.getItem("email");


  // Fetch cart items
  useEffect(() => {
    if (!email) return;

    axios
      .get(`http://localhost:3001/cart/${email}`)
      .then(res => {
        setCartItems(res.data.items || []);
      })
      .catch(err => console.error(err));
  }, [email]);

  // Remove item
  const removeItem = (name) => {
    axios
      .post("http://localhost:3001/remove-from-cart", { email, name })
      .then(res => setCartItems(res.data.items))
      .catch(err => console.error(err));
  };

  
const handleCheckout = async () => {
  try {
    const res = await axios.post(
      "http://localhost:3001/api/stripe/create-checkout-session",
      { email }
    );

    window.location.href = res.data.url; // redirect to Stripe
  } catch (err) {
    console.error(err);
    alert("Checkout failed");
  }
};

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cartItems.map((item, index) => (
              <li key={index}>
                <span className="cart-item-name">
                  {item.name} (x{item.qty})
                </span>

                <span className="cart-item-price">
                  ₹{item.price * item.qty}
                </span>

                <button onClick={() => removeItem(item.name)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <h3>Total: ₹{total}</h3>
            <button className="checkout-btn" onClick={handleCheckout}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
*/