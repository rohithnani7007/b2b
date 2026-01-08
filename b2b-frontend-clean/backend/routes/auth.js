import express from "express";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";

const router = express.Router();

/* =========================
   REGISTER
========================= */
router.post("/register", async (req, res) => {
  try {
    console.log("📥 REGISTER BODY:", req.body);

    const { name, email, phone, password, role } = req.body;

    if (!name || !email || !role) {
      return res.status(400).json({
        message: "Name, email, and role are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const existingUser = await mongoose.connection
      .collection("users")
      .findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    /* ==============================
       SUPPLIER BASIC REGISTRATION
       (NO PASSWORD)
    ============================== */
    if (role === "supplier") {
      await mongoose.connection.collection("users").insertOne({
        name,
        email: normalizedEmail,
        phone: phone || "",
        role: "supplier",
        status: "pending_basic", // 🔑 KEY
        password: null,
        createdAt: new Date(),
      });

      console.log("🕒 SUPPLIER PENDING BASIC APPROVAL:", normalizedEmail);

      return res.status(201).json({
        message:
          "Supplier request submitted. Admin approval required before login.",
      });
    }

    /* ==============================
       OTHER ROLES (BUYER / FUTURE)
    ============================== */
    if (!password) {
      return res.status(400).json({
        message: "Password is required",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await mongoose.connection.collection("users").insertOne({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role,
      status: "active",
      createdAt: new Date(),
    });

    console.log("✅ USER REGISTERED:", normalizedEmail);

    return res.status(201).json({
      message: "Registration successful",
      userId: result.insertedId,
    });

  } catch (err) {
    console.error("❌ REGISTER ERROR:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
});

/* =========================
   LOGIN
========================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({
        message: "Email, password, and role are required",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    const user = await mongoose.connection.collection("users").findOne({
      email: normalizedEmail,
      role,
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

/* =========================
   ADMIN – FINAL SUPPLIER APPROVAL
   CREATE LOGIN CREDENTIALS
   POST /api/admin/supplier/:id/final-approve
========================= */
router.post(
  "/supplier/:id/final-approve",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { password } = req.body;
      const supplierId = req.params.id;

      if (!password) {
        return res.status(400).json({
          message: "Password is required to activate supplier",
        });
      }

      // 1️⃣ Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // 2️⃣ Activate supplier account
      const result = await mongoose.connection
        .collection("users")
        .findOneAndUpdate(
          { _id: new mongoose.Types.ObjectId(supplierId), role: "supplier" },
          {
            $set: {
              password: hashedPassword,
              status: "active",
            },
          },
          { returnDocument: "after" }
        );

      if (!result.value) {
        return res.status(404).json({ message: "Supplier not found" });
      }

      // 3️⃣ Mark supplier details approved
      await mongoose.connection.collection("supplierdetails").updateOne(
        { supplierId: result.value._id },
        { $set: { status: "approved" } }
      );

      console.log("✅ SUPPLIER FULLY APPROVED:", result.value.email);

      res.json({
        message: "Supplier approved and credentials created",
        supplier: {
          email: result.value.email,
        },
      });
    } catch (err) {
      console.error("FINAL APPROVAL ERROR:", err);
      res.status(500).json({ message: "Final approval failed" });
    }
  }
);


    /* ==============================
       BLOCK SUPPLIER LOGIN
    ============================== */
    if (user.role === "supplier") {
      if (user.status !== "active") {
        return res.status(403).json({
          message:
            "Supplier account not approved yet. Please wait for admin approval.",
        });
      }

      if (!user.password) {
        return res.status(403).json({
          message:
            "Supplier credentials not created yet. Admin will contact you.",
        });
      }
    }

    const isMatch = await bcrypt.compare(String(password), user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "your_secret_key",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("❌ LOGIN ERROR:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
