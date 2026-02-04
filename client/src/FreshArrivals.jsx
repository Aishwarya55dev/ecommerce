import { useEffect, useState } from "react";
import axios from "axios";
import "./FreshArrivals.css";

export default function FreshArrivals() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/admin/fresh-arrivals")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const addToCart = (product) => {
    const email = localStorage.getItem("email");
    if (!email) {
      alert("Please login first");
      return;
    }

    axios
      .post("http://localhost:3001/add-to-cart", {
        email,
        name: product.name,
        price: product.price,
      })
      .then(() => alert("Added to cart"))
      .catch(() => alert("Failed to add to cart"));
  };

  return (
    <div className="fresh-page">
      <h2>Fresh Arrivals</h2>

      <div className="fresh-grid">
        {products.map((p) => (
          <div className="fresh-card" key={p._id}>
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>Stock: {p.stock}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
