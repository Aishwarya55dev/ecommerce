import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminLogin.css"; // 👈 import CSS

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3001/api/admin/login",
        { email, password }
      );

      //localStorage.setItem("adminRole", res.data.admin.role);
      //localStorage.setItem("adminEmail", res.data.admin.email);
      localStorage.setItem("token", res.data.token);
      alert("Login Successful!");
      navigate("/admin/dashboard");
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <h2 className="admin-login-title">Admin Login</h2>

        <input
          className="admin-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="admin-input"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="admin-login-btn" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}

