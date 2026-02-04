import { Link } from "react-router-dom";
import "./AdminDashboard.css"; // 👈 import CSS

export default function AdminDashboard() {
  return (
    <div className="admin-dashboard-page">
      <h2 className="admin-dashboard-title">Admin Dashboard</h2>

      <div className="admin-dashboard-card">
        <Link
          className="admin-dashboard-link add-product"
          to="/admin/add"
        >
          Add Product
        </Link>

        <Link
          className="admin-dashboard-link manage-product"
          to="/admin/manage"
        >
          Manage Products
        </Link>
      </div>
    </div>
  );
}

