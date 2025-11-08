import express from "express";
import Booking from "../models/Booking.js";
import ServiceProvider from "../models/ServiceProvider.js";

const router = express.Router();

// --- Bayesian helper ---
function bayesianScore(p, globalAvg, m = 5) {
  const v = p.ratingCount || 0;
  const R = p.averageRating || 0;
  const C = globalAvg || 0;
  return (v/(v+m))*R + (m/(v+m))*C;
}

// 1) Create booking
router.post("/", async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// 2) Get verified providers for services (ranked)
router.get("/candidates", async (req, res) => {
  try {
    const { services = "" } = req.query;          // "Plumbing,Electrical Repairs"
    const list = services.split(",").map(s => s.trim()).filter(Boolean);

    // verified providers who have ANY of the requested services
    const providers = await ServiceProvider.find({
      status: "verified",
      skills: { $in: list },
    }).lean();

    const globalAvg = providers.length
      ? providers.reduce((a, b) => a + (b.averageRating || 0), 0) / providers.length
      : 0;

    const ranked = providers
      .map(p => ({ ...p, weightedScore: bayesianScore(p, globalAvg, 5) }))
      .sort((a, b) => b.weightedScore - a.weightedScore);

    res.json(ranked);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// 3) Provider accepts a booking
router.patch("/:id/provider-accept", async (req, res) => {
  try {
    const { providerId } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: "provider_accepted", providerId },
      { new: true }
    );
    res.json(booking);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// 4) Customer confirms
router.patch("/:id/customer-confirm", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: "both_confirmed" },
      { new: true }
    );
    res.json(booking);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// 5) Mark completed (called after service day)
router.patch("/:id/complete", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: "completed" },
      { new: true }
    );
    res.json(booking);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

export default router;
