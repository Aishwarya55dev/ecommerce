import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddProduct.css";

export default function AddProduct() {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    name: "",
    price: "",
    stock: ""
  });

  const submit = async () => {
    try {
      await axios.post(
        "http://localhost:3001/api/admin/add",
        product,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      alert("Product Added Successfully!");
      navigate("/admin/dashboard");
      setProduct({ name: "", price: "", stock: "" });
    } catch (err) {
      console.error(err);
      alert("Failed to add product");
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-card">
        <h3 className="add-product-title">Add Product</h3>

        <input
          className="add-product-input"
          placeholder="Name"
          value={product.name}
          onChange={(e) =>
            setProduct({ ...product, name: e.target.value })
          }
        />

        <input
          className="add-product-input"
          placeholder="Price"
          type="number"
          value={product.price}
          onChange={(e) =>
            setProduct({ ...product, price: e.target.value })
          }
        />

        <input
          className="add-product-input"
          placeholder="Stock"
          type="number"
          value={product.stock}
          onChange={(e) =>
            setProduct({ ...product, stock: e.target.value })
          }
        />

        <button className="add-product-btn" onClick={submit}>
          Add Product
        </button>
      </div>
    </div>
  );
}
