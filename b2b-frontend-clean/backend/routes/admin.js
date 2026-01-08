import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

import User from "../models/user.js";
import SupplierDetails from "../models/SupplierDetails.js";

const router = express.Router();

/* ==========================================================
   ADMIN LOGIN
   POST /api/admin/login
========================================================== */
router.post("/login", async (req, res) => {
  try {
    let { email, password } = req.body;
    email = email?.toLowerCase().trim();

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const admin = await User.findOne({ email, role: "admin" });
    if (!admin) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid admin credentials" });
    }

    const token = jwt.sign(
      { id: admin._id, role: admin.role },
      process.env.JWT_SECRET || "your_secret_key",
      { expiresIn: "1d" }
    );

    res.json({
      message: "Admin login successful",
      token,
      user: { id: admin._id, role: admin.role, name: "Admin" },
    });
  } catch (err) {
    console.error("ADMIN LOGIN ERROR:", err);
    res.status(500).json({ message: "Server error" });
  }
});

/* ==========================================================
   ADMIN – FETCH PENDING SUPPLIERS
========================================================== */
router.get("/suppliers", protect, allowRoles("admin"), async (req, res) => {
  try {
    const suppliers = await User.find({
      role: "supplier",
      status: "pending",
    })
      .select("-password")
      .sort({ createdAt: -1 });

    res.json(suppliers);
  } catch (err) {
    console.error("ADMIN FETCH SUPPLIERS ERROR:", err);
    res.status(500).json({ message: "Failed to load suppliers" });
  }
});

/* ==========================================================
   ADMIN – APPROVE SUPPLIER
========================================================== */
router.post(
  "/supplier/:id/approve",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const supplier = await User.findOne({
        _id: req.params.id,
        role: "supplier",
      });

      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }

      supplier.status = "approved";
      await supplier.save();

      res.json({ message: "Supplier approved successfully" });
    } catch (err) {
      console.error("APPROVAL ERROR:", err);
      res.status(500).json({ message: "Approval failed" });
    }
  }
);

/* ==========================================================
   ADMIN – REJECT SUPPLIER
========================================================== */
router.post(
  "/supplier/:id/reject",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const supplier = await User.findOne({
        _id: req.params.id,
        role: "supplier",
      });

      if (!supplier) {
        return res.status(404).json({ message: "Supplier not found" });
      }

      supplier.status = "rejected";
      await supplier.save();

      res.json({ message: "Supplier rejected successfully" });
    } catch (err) {
      res.status(500).json({ message: "Rejection failed" });
    }
  }
);

/* ==========================================================
   ADMIN – VIEW SUPPLIER FULL DETAILS
========================================================== */
router.get(
  "/supplier/:id/details",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const details = await SupplierDetails.findOne({
        userId: req.params.id,
      });

      if (!details) {
        return res.status(404).json({ message: "No supplier details found" });
      }

      res.json(details);
    } catch (err) {
      console.error("FETCH DETAILS ERROR:", err);
      res.status(500).json({ message: "Failed to fetch details" });
    }
  }
);

export default router;
