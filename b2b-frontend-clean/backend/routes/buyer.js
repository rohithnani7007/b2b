import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Order from "../models/order.js";

const router = express.Router();

/**
 * BUYER DASHBOARD (REAL PURCHASE DATA)
 */
router.get("/dashboard", protect, async (req, res) => {
  try {
    const buyerId = req.user.id;

    /* =====================
       ORDER STATS
    ===================== */
    const totalOrders = await Order.countDocuments({ buyerId });

    const activeOrders = await Order.countDocuments({
      buyerId,
      status: { $in: ["placed", "processing"] },
    });

    const verifiedOrders = await Order.countDocuments({
      buyerId,
      status: "verified",
    });

    /* =====================
       RECENT ORDERS
    ===================== */
    const recentOrders = await Order.find({ buyerId })
      .sort({ createdAt: -1 })
      .limit(5)
      .select("_id status totalAmount createdAt");

    res.status(200).json({
      stats: {
        totalOrders,
        activeOrders,
        verifiedOrders,
      },
      recentOrders,
    });
  } catch (error) {
    console.error("Buyer dashboard error:", error);
    res.status(500).json({ message: "Dashboard fetch failed" });
  }
});

export default router;
