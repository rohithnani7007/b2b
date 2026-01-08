import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

await mongoose.connect("mongodb://127.0.0.1:27017/b2b_marketplace");

const newPassword = "Admin@123";
const hashedPassword = await bcrypt.hash(newPassword, 10);

const result = await User.updateOne(
  { email: "admin@b2b.com", role: "admin" },
  { $set: { password: hashedPassword } }
);

console.log("Password reset result:", result);
process.exit();
