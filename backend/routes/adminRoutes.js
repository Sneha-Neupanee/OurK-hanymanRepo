import express from "express";
import jwt from "jsonwebtoken";
import ServiceProvider from "../models/ServiceProvider.js";
import authAdmin from "../middleware/authAdmin.js";

const router = express.Router();

/** POST /api/admin/login */
router.post("/login", (req, res) => {
  const { email, password } = req.body || {};
  if (
    email === process.env.ADMIN_EMAIL &&
    password === process.env.ADMIN_PASSWORD
  ) {
    const token = jwt.sign({ role: "admin", email }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    return res.json({ token });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

/** GET /api/admin/providers?status=pending|verified|rejected */
router.get("/providers", authAdmin, async (req, res) => {
  const { status } = req.query;
  const filter = status ? { status } : {};
  const docs = await ServiceProvider.find(filter).sort({ createdAt: -1 });
  res.json(docs);
});

/** PATCH /api/admin/providers/:id/verify */
router.patch("/providers/:id/verify", authAdmin, async (req, res) => {
  const doc = await ServiceProvider.findByIdAndUpdate(
    req.params.id,
    { status: "verified", verifiedAt: new Date() },
    { new: true }
  );
  if (!doc) return res.status(404).json({ message: "Not found" });
  res.json(doc);
});

/** PATCH /api/admin/providers/:id/reject */
router.patch("/providers/:id/reject", authAdmin, async (req, res) => {
  const doc = await ServiceProvider.findByIdAndUpdate(
    req.params.id,
    { status: "rejected", verifiedAt: null },
    { new: true }
  );
  if (!doc) return res.status(404).json({ message: "Not found" });
  res.json(doc);
});

export default router;
