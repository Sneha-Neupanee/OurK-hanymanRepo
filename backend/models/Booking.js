import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    customerName: String,
    customerPhone: String,
    customerEmail: String,
    location: String,                  // e.g. city/area/address
    services: [String],                // selected services
    preferredDate: Date,
    preferredTime: String,             // store as string for simplicity

    // matching / lifecycle
    status: {
      type: String,
      enum: ["created", "provider_accepted", "both_confirmed", "completed", "cancelled"],
      default: "created",
    },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: "ServiceProvider" }, // filled after acceptance
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
