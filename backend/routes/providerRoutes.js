import express from "express";
import multer from "multer";
import path from "path";
import Provider from "../models/ServiceProvider.js";

const router = express.Router();

// ✅ Multer file storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ✅ POST /api/providers/register
router.post(
  "/register",
  upload.fields([
    { name: "headshot", maxCount: 1 },
    { name: "citizenshipFront", maxCount: 1 },
    { name: "citizenshipBack", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      console.log("📩 Incoming form data:", req.body);
      console.log("📂 Uploaded files:", req.files);

      const data = req.body;
      const files = req.files;

      // ✅ Handle skills (React sends "skills" multiple times)
      let skills = [];
      if (Array.isArray(data.skills)) {
        skills = data.skills;
      } else if (typeof data.skills === "string") {
        skills = [data.skills];
      }

      // ✅ Create provider
      const provider = new Provider({
        fullName: data.fullName,
        phone: data.phone,
        email: data.email,
        experience: data.experience,
        skills,
        headshot: files.headshot?.[0]?.path?.replace(/\\/g, "/") || "",
        citizenshipFront:
          files.citizenshipFront?.[0]?.path?.replace(/\\/g, "/") || "",
        citizenshipBack:
          files.citizenshipBack?.[0]?.path?.replace(/\\/g, "/") || "",
      });

      await provider.save();
      console.log("✅ Provider saved:", provider);
      res.status(201).json({ message: "Registration submitted", provider });
    } catch (err) {
      console.error("❌ Backend error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

export default router;
