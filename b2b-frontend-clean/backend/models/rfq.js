import mongoose from "mongoose";

const rfqSchema = new mongoose.Schema(
  {
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    productId: {
      type: String, // mock product for now
      required: true,
    },

    productName: String,

    initialPrice: {
      type: Number,
      required: true,
    },

    finalPrice: Number, // set after negotiation

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.models.RFQ ||
  mongoose.model("RFQ", rfqSchema);
