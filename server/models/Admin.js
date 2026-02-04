const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: "admin" }
});

// ✅ 3rd argument keeps your old 'admin' collection
module.exports = mongoose.model("Admin", adminSchema, "admin");

