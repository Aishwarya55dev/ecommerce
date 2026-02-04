import React, { useState } from 'react'
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios'
import './Signup.css';

function Login() {
    const [email, setEmail] = useState()
    const [password, setPassword] = useState()
    const navigate = useNavigate()

const handleSubmit = (e) => {
        e.preventDefault()

        axios.post('http://localhost:3001/login', { email, password })
            .then(result => {
                console.log(result.data);

                if (
                    result.data === "Success" ||
                    result.data.status === "success"
                ) {
                    // ✅ STORE EMAIL AFTER LOGIN
                    localStorage.setItem("email", email);

                    // redirect to ecommerce landing page
                    navigate('/home');
                } else {
                    alert("Unsuccessful login: user not found or wrong credentials");
                }
            })
            .catch(err => console.log(err))
    }


    return (
        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                backgroundImage: "url('/bg.avif')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div
                className="login-block p-3 rounded-4 w-25"
                style={{
                    backdropFilter: "blur(5px)",
                    WebkitBackdropFilter: "blur(10px)",
                    borderRadius: "30px"
                }}
            >
                <h2 className="fw-bold text-center mb-4">Login</h2>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="login-label">Email</label>
                        <input
                            type="email"
                            placeholder="Enter Email"
                            className="form-control"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <label className="login-label">Password</label>
                        <input
                            type="password"
                            placeholder="Enter Password"
                            className="form-control"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-success w-100">
                        Login
                    </button>
                </form>

                <p className="mt-3 text-center">
                    Create a new account{" "}
                    <Link to="/register">Sign Up</Link>
                </p>
            </div>
        </div>
    )
}

export default Login;
