import express from "express";
import mongoose from "mongoose";

// middleware
import { protect } from "../middleware/authMiddleware.js";

// models
import User from "../models/user.js";
import SupplierDetails from "../models/SupplierDetails.js";

const router = express.Router();

/* ==========================================================
   GET CURRENT SUPPLIER PROFILE
========================================================== */
router.get("/me", protect, async (req, res) => {
  try {
    const supplier = await User.findById(req.user.id).select("-password");
    if (!supplier) {
      return res.status(404).json({ message: "Supplier not found" });
    }
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ==========================================================
   SUBMIT FULL DETAILS (FOR ADMIN REVIEW)
========================================================== */
router.post("/submit-details", protect, async (req, res) => {
  try {
    const { companyName, products, location, licenseNumber } = req.body;

    // 1️⃣ Find supplier in USERS collection
    const supplier = await User.findById(req.user.id);

    if (!supplier || supplier.role !== "supplier") {
      return res.status(404).json({ message: "Supplier not found" });
    }

    // 2️⃣ Save / update supplier business details
    const existingDetails = await SupplierDetails.findOne({
      userId: supplier._id,
    });

    if (existingDetails) {
      existingDetails.companyName = companyName;
      existingDetails.products = products;
      existingDetails.location = location;
      existingDetails.licenseNumber = licenseNumber;
      await existingDetails.save();
    } else {
      await SupplierDetails.create({
        userId: supplier._id,
        companyName,
        products,
        location,
        licenseNumber,
      });
    }

    // 3️⃣ Update supplier status FOR ADMIN
    supplier.status = "pending";
    await supplier.save();

    res.json({
      message: "Details submitted successfully. Awaiting admin approval.",
    });
  } catch (err) {
    console.error("SUBMIT DETAILS ERROR:", err);
    res.status(500).json({ message: "Failed to submit details" });
  }
});

export default router;
