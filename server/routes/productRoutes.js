const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const verifyAdmin = require("../middleware/verifyAdmin");

// ================= ADD PRODUCT (ADMIN)
router.post("/add", verifyAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Failed to add product" });
  }
});

// ================= GET ALL PRODUCTS (ADMIN)
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// ================= DELETE PRODUCT (ADMIN)
router.delete("/products/:id", verifyAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});

// ================= FRESH ARRIVALS (USER)
// Fresh Arrivals (latest products for users)
router.get("/fresh-arrivals", async (req, res) => {
  try {
    const products = await Product.find()
      .sort({ createdAt: -1 }); // newest first

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch fresh arrivals" });
  }
});
module.exports = router;

/*const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const verifyAdmin = require("../middleware/verifyAdmin");

// Add a product
router.post("/add", verifyAdmin, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Failed to add product" });
  }
});

// Get all products (for Manage Products page)
router.get("/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

// Delete a product by ID
router.delete("/products/:id", verifyAdmin, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete product" });
  }
});

module.exports = router;
*/