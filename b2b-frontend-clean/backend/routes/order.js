import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Order from "../models/order.js";
import RFQ from "../models/rfq.js";

const router = express.Router();

/* ==============================
   CREATE ORDER (AFTER PAYMENT)
============================== */
router.post("/create-from-rfq", protect, async (req, res) => {
  try {
    const { rfqId, paymentId } = req.body;

    // 1️⃣ Get RFQ
    const rfq = await RFQ.findById(rfqId);

    if (!rfq) {
      return res.status(404).json({ message: "RFQ not found" });
    }

    if (rfq.status !== "approved") {
      return res.status(400).json({
        message: "RFQ not approved yet",
      });
    }

    // 2️⃣ Create Order
    const order = await Order.create({
      buyerId: req.user.id,
      supplierId: rfq.supplierId, // ✅ IMPORTANT FOR SUPPLIER DASHBOARD
      items: [
        {
          productId: rfq.productId,
          name: rfq.productName,
          quantity: 1,
          price: rfq.finalPrice,
        },
      ],
      totalAmount: rfq.finalPrice,
      status: "placed",
      paymentId,
    });

    /* ==============================
       🔔 REAL-TIME SUPPLIER UPDATE
    ============================== */
    if (req.io && rfq.supplierId) {
      req.io
        .to(`supplier_${rfq.supplierId.toString()}`)
        .emit("supplier-update", {
          type: "NEW_ORDER",
          order,
        });
    }

    res.status(201).json(order);
  } catch (err) {
    console.error("Order create error:", err);
    res.status(500).json({ message: "Order creation failed" });
  }
});

/* ==============================
   BUYER: MY ORDERS
============================== */
router.get("/my", protect, async (req, res) => {
  try {
    const orders = await Order.find({ buyerId: req.user.id }).sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

export default router;
