import express from "express";
import Product from "../models/product.js";
import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

/* GET ALL PRODUCTS (ADMIN) */
router.get("/", protect, allowRoles("admin"), async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json(products);
});

/* ADD PRODUCT (SUPPLIER / ADMIN) */
router.post("/", protect, allowRoles("supplier", "admin"), async (req, res) => {
  const product = await Product.create(req.body);

  // 🔴 REAL-TIME EVENT
  req.io.emit("product:added", product);

  res.status(201).json(product);
});

/* UPDATE PRODUCT */
router.put("/:id", protect, allowRoles("supplier", "admin"), async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  req.io.emit("product:updated", product);
  res.json(product);
});

/* DELETE PRODUCT */
router.delete("/:id", protect, allowRoles("admin"), async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);

  req.io.emit("product:deleted", req.params.id);
  res.json({ success: true });
});

export default router;
