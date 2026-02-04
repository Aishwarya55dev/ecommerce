// --- server/routes/cartRoutes.js ---
const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// Add to cart
router.post("/add-to-cart", async (req, res) => {
  const { email, name, price } = req.body;
  let cart = await Cart.findOne({ userEmail: email });
  if (!cart) cart = new Cart({ userEmail: email, items: [] });

  const item = cart.items.find(i => i.name === name);
  if (item) item.qty += 1;
  else cart.items.push({ name, price: Number(price), qty: 1 });

  await cart.save();
  res.json(cart);
});

// Get cart items
router.get("/:email", async (req, res) => {
  const cart = await Cart.findOne({ userEmail: req.params.email });
  res.json(cart || { items: [] });
});

// Remove item
router.post("/remove", async (req, res) => {
  const { email, name } = req.body;
  const cart = await Cart.findOne({ userEmail: email });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(i => i.name !== name);
  await cart.save();
  res.json({ items: cart.items });
});

module.exports = router;
