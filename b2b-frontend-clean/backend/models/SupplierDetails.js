import mongoose from "mongoose";

const supplierDetailsSchema = new mongoose.Schema(
  {
    // Reference to the main User (Supplier)
    supplier: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // One details profile per supplier
    },
    // Company Information
    companyName: { type: String, required: true },
    businessType: { type: String, default: "Manufacturer" }, // e.g., Manufacturer, Wholesaler, Trading Co.
    yearEstablished: { type: String },
    companySize: { type: String }, // e.g., 10-50, 50-200
    website: { type: String },

    // Product & Trade Info
    mainProducts: [{ type: String }],
    targetMarkets: [{ type: String }],
    annualRevenue: { type: String },

    // Contact & Verification
    officeAddress: { type: String },
    phone: { type: String },
    linkedinProfile: { type: String },
    
    // Administrative
    isVerified: { type: Boolean, default: false },
    verificationDate: { type: Date }
  },
  { 
    timestamps: true // Automatically creates 'createdAt' and 'updatedAt'
  }
);

// This ensures the model exports correctly for your admin.js import
const SupplierDetails = mongoose.model("SupplierDetails", supplierDetailsSchema);
export default SupplierDetails;