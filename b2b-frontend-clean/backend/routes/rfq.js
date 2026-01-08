import express from "express";
import mongoose from "mongoose";
import RFQ from "../models/rfq.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* ======================
   CREATE RFQ (BUYER)
====================== */
router.post("/create", protect, async (req, res) => {
  try {
    const { productId, productName, initialPrice } = req.body;

    if (!productId || !productName || !initialPrice) {
      return res.status(400).json({
        message: "Missing required RFQ fields",
      });
    }

    const rfq = await RFQ.create({
      buyerId: req.user.id,
      productId,
      productName,
      initialPrice,
      status: "pending",
    });

    res.status(201).json(rfq);
  } catch (err) {
    console.error("🔥 RFQ CREATE ERROR:", err);
    res.status(500).json({ message: "RFQ creation failed" });
  }
});

/* ======================
   GET RFQ DETAILS
====================== */
router.get("/:id", protect, async (req, res) => {
  try {
    const rfqId = req.params.id;
    console.log("RFQ ID:", rfqId);

    // ✅ PREVENT MONGOOSE CAST ERROR
    if (!mongoose.Types.ObjectId.isValid(rfqId)) {
      return res.status(400).json({
        message: "Invalid RFQ ID format",
      });
    }

    const rfq = await RFQ.findById(rfqId);

    if (!rfq) {
      return res.status(404).json({ message: "RFQ not found" });
    }

    res.json(rfq);
  } catch (err) {
    console.error("🔥 RFQ FETCH ERROR:", err);
    res.status(500).json({ message: "Failed to fetch RFQ" });
  }
});

/* ======================
   ADMIN APPROVE RFQ
====================== */
router.put(
  "/:id/approve",
  protect,
  allowRoles("admin"),
  async (req, res) => {
    try {
      const { finalPrice } = req.body;
      const rfqId = req.params.id;

      if (!mongoose.Types.ObjectId.isValid(rfqId)) {
        return res.status(400).json({
          message: "Invalid RFQ ID format",
        });
      }

      if (!finalPrice) {
        return res.status(400).json({
          message: "Final price is required",
        });
      }

      const rfq = await RFQ.findByIdAndUpdate(
        rfqId,
        {
          finalPrice,
          status: "approved",
        },
        { new: true }
      );

      if (!rfq) {
        return res.status(404).json({ message: "RFQ not found" });
      }

      res.json(rfq);
    } catch (err) {
      console.error("🔥 RFQ APPROVAL ERROR:", err);
      res.status(500).json({ message: "RFQ approval failed" });
    }
  }
);

export default router;
