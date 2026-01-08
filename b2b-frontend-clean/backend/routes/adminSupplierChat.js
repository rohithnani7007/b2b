import express from "express";
import AdminSupplierMessage from "../models/adminSupplierMessage.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

/* =========================
   GET CHAT HISTORY
========================= */
router.get("/:supplierId", protect, async (req, res) => {
  const { supplierId } = req.params;

  // Only admin or that supplier can read
  if (
    req.user.role !== "admin" &&
    req.user.id !== supplierId
  ) {
    return res.status(403).json({ message: "Access denied" });
  }

  const messages = await AdminSupplierMessage.find({ supplierId }).sort({
    createdAt: 1,
  });

  res.json(messages);
});

/* =========================
   SEND MESSAGE
========================= */
router.post("/", protect, async (req, res) => {
  const { supplierId, text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Message required" });
  }

  const message = await AdminSupplierMessage.create({
    supplierId,
    senderRole: req.user.role,
    text,
  });

  // 🔔 REAL-TIME EMIT
  req.io
    .to(`admin_supplier_${supplierId}`)
    .emit("admin-supplier-message", message);

  res.status(201).json(message);
});

export default router;
