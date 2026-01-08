import mongoose from "mongoose";

const supplierSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  phone: String,

  // Fields for the "Full Details" stage
  companyName: String,
  products: String,
  location: String,
  licenseNumber: String,

  status: {
    type: String,
    enum: ["pending_basic", "basic_approved", "pending_full", "approved"],
    default: "pending_basic",
  },

  createdAt: { type: Date, default: Date.now },
});

// Ensure the export name matches your import in the route file
export default mongoose.model("Supplier", supplierSchema);