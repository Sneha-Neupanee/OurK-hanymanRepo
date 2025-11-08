import mongoose from "mongoose";

const providerSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    experience: { type: Number, required: true },
    skills: [{ type: String }],
    headshot: { type: String },
    citizenshipFront: { type: String },
    citizenshipBack: { type: String },

    // ✅ Admin review fields
    status: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    verifiedAt: Date,

    // ✅ Ratings (for booking feedback system)
    averageRating: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true } // automatically adds createdAt and updatedAt
);

const ServiceProvider = mongoose.model("ServiceProvider", providerSchema);
export default ServiceProvider;
