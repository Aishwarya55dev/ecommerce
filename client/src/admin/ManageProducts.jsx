import axios from "axios";
import { useEffect, useState } from "react";
import "./ManageProducts.css";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);

  // Fetch all products on mount
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/admin/products", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      }
    };
    fetchProducts();
  }, []);

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/api/admin/products/${id}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setProducts(products.filter((p) => p._id !== id));
    } catch (err) {
      alert("Failed to delete product");
    }
  };

  return (
    <div className="manage-products-page">
      <h3 className="manage-products-title">Manage Products</h3>

      <div className="manage-products-card">
        {products.length === 0 ? (
          <p className="no-products-text">No products found</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className="product-row">
              <span className="product-info">
                {p.name} - Stock: {p.stock} - Price: ₹{p.price}
              </span>
              <button
                className="delete-product-btn"
                onClick={() => deleteProduct(p._id)}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


