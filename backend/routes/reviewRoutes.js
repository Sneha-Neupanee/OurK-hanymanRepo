import express from "express";
import Review from "../models/Review.js";
import ServiceProvider from "../models/ServiceProvider.js";
import Booking from "../models/Booking.js";

const router = express.Router();

// Create a review (only if booking is completed)
router.post("/", async (req, res) => {
  try {
    const { bookingId, providerId, rating, comment } = req.body;
    const booking = await Booking.findById(bookingId);
    if (!booking || booking.status !== "completed") {
      return res.status(400).json({ error: "Booking not completed yet" });
    }

    const review = await Review.create({ bookingId, providerId, rating, comment });

    // incremental update
    const p = await ServiceProvider.findById(providerId);
    const total = (p.averageRating || 0) * (p.ratingCount || 0) + rating;
    const count = (p.ratingCount || 0) + 1;

    p.averageRating = total / count;
    p.ratingCount = count;
    await p.save();

    res.status(201).json(review);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
