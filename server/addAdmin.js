const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./models/Admin"); // points to models/Admin.js

mongoose.connect("mongodb://localhost:27017/employee");

async function addAdmin() {
  const hashedPassword = await bcrypt.hash("Admin@123", 10);

  // ⚠️ Delete old admin if exists
  await Admin.deleteMany({ email: "admin@example.com" });

  const admin = new Admin({
    email: "admin@example.com",
    password: hashedPassword,
    role: "admin"
  });

  await admin.save();
  console.log("✅ Default admin added to 'admin' collection!");
  mongoose.disconnect();
}

addAdmin();



