import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

const MONGO_URI = "mongodb://127.0.0.1:27017/b2b_marketplace";

const resetPassword = async () => {
  await mongoose.connect(MONGO_URI);

  const newPassword = "Admin@123";
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  const result = await User.updateOne(
    { role: "admin" },
    { $set: { password: hashedPassword } }
  );

  console.log("✅ Admin password reset");
  console.log("👉 Password:", newPassword);
  console.log("Matched:", result.matchedCount);

  process.exit();
};

resetPassword();
