import mongoose from "mongoose";

const adminSupplierMessageSchema = new mongoose.Schema(
  {
    supplierId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    senderRole: {
      type: String,
      enum: ["admin", "supplier"],
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "AdminSupplierMessage",
  adminSupplierMessageSchema
);
