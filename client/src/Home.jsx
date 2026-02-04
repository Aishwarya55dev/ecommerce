import axios from "axios";
import { useEffect, useState } from "react";
import "./Home.css";


const Home = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const hero = document.querySelector(".hero");
    const banners = ["banner1.jpg", "banner2.jpg"];
    let current = 0;

    const interval = setInterval(() => {
      current = (current + 1) % banners.length;
      hero.style.backgroundImage = `url(${banners[current]})`;
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const products = [
    { name: "smart watch", category: "electronics", price: "₹2,999", img: "smartwatch.webp" },
    { name: "wireless headphones", category: "electronics", price: "₹1,999", img: "wirelessheadphone.webp" },
    { name: "running shoes", category: "footwear", price: "₹3,499", img: "runningshoes.webp" },
    { name: "dress", category: "fashion", price: "₹1,499", img: "fashiondress.png" },
    { name: "fitness smart watch", category: "electronics", price: "₹3,499", img: "fitnesswatch.png" },
  ];

  const filteredProducts = products.filter(p =>
    p.name.includes(search.toLowerCase()) &&
    (category === "all" || p.category === category)
  );

  const handleAddToCart = (product) => {
  const email = localStorage.getItem("email");

  if (!email) {
    alert("Please login first");
    return;
  }

  axios.post("http://localhost:3001/add-to-cart", {
    email: email,
    name: product.name,
    price: product.price.replace("₹", "").replace(",", "")
  })
  .then(res => {
    alert("Added to cart");
    console.log(res.data);
  })
  .catch(err => {
    console.error(err);
    alert("Error adding to cart");
  });
};


  return (
    <>
      {}
      <nav className="navbar">
        <h2 className="logo">ShopEase</h2>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#products">Categories</a></li>
          <li>
      <a href="/fresh-arrivals" className="fresh-btn">
        Fresh Arrivals
      </a>
    </li>
          <li><a href="/cart">Cart</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {}
      <section id="home" className="hero"></section>

      {}
      <section id="hero-text" className="hero-text">
        <h1>Shop Smart, Shop Fast</h1>
        <p>Discover the best deals on top products</p>
        <button className="cta">Shop Now</button>
      </section>

      {}
      <section id="products" className="products">
        <h2>Featured Products</h2>

        <div className="product-controls">
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => setSearch(e.target.value)}
          />

          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="fashion">Fashion</option>
            <option value="footwear">Footwear</option>
          </select>
        </div>

        <div className="product-grid">
          {filteredProducts.map((p, index) => (
            <div className="product-card" key={index}>
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.price}</p>
              <button onClick={() => handleAddToCart(p)}>
  Add to Cart
</button>

            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <p>Email: support@shopease.com</p>
        <p>Phone: +91 9876543210</p>
      </section>
      <footer>
        <p>© 2026 ShopEase. All Rights Reserved.</p>
      </footer>
    </>
  );
};

export default Home;
