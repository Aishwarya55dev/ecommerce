import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Signup from './signup'
//import {BrowserRouter ,Routes ,Route} from 'react-router-dom'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from './Login'
import Home from './Home'
import Cart from "./Cart";
import AdminDashboard from "./admin/AdminDashboard";
import AddProduct from "./admin/AddProduct";
import ManageProducts from "./admin/ManageProducts";
import AdminLogin from "./admin/AdminLogin";
import FreshArrivals from "./FreshArrivals";
import CheckoutSuccess from "./CheckoutSuccess";

function App() {

  
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path='/register' element={<Signup />}> </Route >
       <Route path='/login' element={<Login />}> </Route >
       <Route path='/home' element={<Home />}></Route>
       <Route path="/fresh-arrivals" element={<FreshArrivals />} />
       <Route path="/cart" element={<Cart />} />
       <Route path="/checkout-success" element={<CheckoutSuccess />} />
      <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add" element={<AddProduct />} />
        <Route path="/admin/manage" element={<ManageProducts />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App
