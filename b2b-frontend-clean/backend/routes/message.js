import express from "express";
import Message from "../models/message.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// SEND MESSAGE
router.post("/", protect, async (req, res) => {
  try {
    const { rfqId, text } = req.body;

    const message = await Message.create({
      rfqId,
      text,
      senderId: req.user.id,
      senderRole: req.user.role,
    });

    // 🔥 EMIT USING req.io
    req.io.to(`rfq_${rfqId}`).emit("new-message", message);

    console.log("📤 Message emitted to room:", `rfq_${rfqId}`);

    res.status(201).json(message);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Message send failed" });
  }
});

// GET MESSAGES
router.get("/:rfqId", protect, async (req, res) => {
  const messages = await Message.find({ rfqId: req.params.rfqId }).sort("createdAt");
  res.json(messages);
});

export default router;
