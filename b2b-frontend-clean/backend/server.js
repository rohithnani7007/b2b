import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

/* ================= IMPORT ROUTES ================= */
import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import buyerRoutes from "./routes/buyer.js";
import supplierRoutes from "./routes/supplier.js";
import rfqRoutes from "./routes/rfq.js";
import messageRoutes from "./routes/message.js";
import orderRoutes from "./routes/order.js";
import productRoutes from "./routes/product.js";
import adminSupplierChatRoutes from "./routes/adminSupplierChat.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

/* ================= BASIC MIDDLEWARE ================= */
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

/* ================= SOCKET.IO ================= */
const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("🟢 Socket connected:", socket.id);

  socket.on("join-rfq", (rfqId) => {
    socket.join(`rfq_${rfqId}`);
  });

  socket.on("send-message", (data) => {
    io.to(`rfq_${data.rfqId}`).emit("receive-message", data);
  });

  socket.on("disconnect", () => {
    console.log("🔴 Socket disconnected:", socket.id);
  });
});

/* Make io available inside routes */
app.use((req, res, next) => {
  req.io = io;
  next();
});

/* ================= ROUTES ================= */
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);          // ✅ FIXED (IMPORTANT)
app.use("/api/buyer", buyerRoutes);
app.use("/api/supplier", supplierRoutes);
app.use("/api/rfq", rfqRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin-supplier-chat", adminSupplierChatRoutes);

/* ================= HEALTH CHECK ================= */
app.get("/api/health", (_, res) => {
  res.json({ status: "OK", server: "running" });
});

/* ================= GLOBAL ERROR HANDLER ================= */
app.use((err, req, res, next) => {
  console.error("🔥 UNHANDLED ERROR:", err);
  res.status(500).json({ message: "Internal server error" });
});

/* ================= DATABASE + SERVER ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log(`✅ MongoDB Connected: ${mongoose.connection.name}`);
    server.listen(process.env.PORT || 5001, () => {
      console.log("🚀 Server running on http://localhost:5001");
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
  });
