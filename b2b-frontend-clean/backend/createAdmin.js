const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

mongoose
  .connect("mongodb://127.0.0.1:27017/b2b_marketplace")
  .then(() => console.log("MongoDB Connected"));

async function createAdmin() {
  const existing = await User.findOne({ email: "admin@b2b.com" });

  if (existing) {
    console.log("⚠️ Admin already exists");
    process.exit();
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);

  await User.create({
    name: "Admin",
    email: "admin@b2b.com",
    password: hashedPassword,
    role: "admin",
  });

  console.log("✅ Admin user created successfully");
  process.exit();
}

createAdmin();
