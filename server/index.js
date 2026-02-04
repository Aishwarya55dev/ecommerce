require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const EmployeeModel = require("./models/Employee");
const CartModel = require("./models/Cart");
const OrderModel = require("./models/Order");


const adminRoutes = require("./routes/adminRoutes");
const productRoutes = require("./routes/productRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// ===== ROUTES =====
app.use("/api/admin", adminRoutes);
app.use("/api/admin", productRoutes);
app.use("/api/stripe", require("./routes/stripeRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
// ===== DATABASE =====
mongoose.connect("mongodb://localhost:27017/employee")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// ===== USER LOGIN (UNCHANGED) =====
app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await EmployeeModel.findOne({ email });

  if (!user) return res.json({ status: "error", message: "User not found" });
  if (user.password !== password)
    return res.json({ status: "error", message: "Incorrect password" });

  res.json({ status: "success", email: user.email });
});
// ===== REGISTER NEW USER =====

app.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await EmployeeModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Save new user
    const newUser = new EmployeeModel({ name, email, password });
    await newUser.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ===== CART / CHECKOUT (UNCHANGED) =====
app.post("/add-to-cart", async (req, res) => {
  const { email, name, price } = req.body;

  let cart = await CartModel.findOne({ userEmail: email });
  if (!cart) cart = new CartModel({ userEmail: email, items: [] });

  const item = cart.items.find(i => i.name === name);
  if (item) item.qty += 1;
  else cart.items.push({ name, price, qty: 1 });

  await cart.save();
  res.json(cart);
});

app.get("/cart/:email", async (req, res) => {
  const cart = await CartModel.findOne({ userEmail: req.params.email });
  res.json(cart || { items: [] });
});

app.post("/checkout", async (req, res) => {
  const { email } = req.body;

  const cart = await CartModel.findOne({ userEmail: email });
  if (!cart || cart.items.length === 0)
    return res.json({ status: "error", message: "Cart is empty" });

  const total = cart.items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const order = await OrderModel.create({
    userEmail: email,
    items: cart.items,
    total,
  });

  cart.items = [];
  await cart.save();

  res.json({ status: "success", order });
});

// ===== SERVER =====
app.listen(3001, () => {
  console.log("Server running on port 3001");
});
