import express from "express";
import multer from "multer";
import Service from "../model/serviceModel.js";

const router = express.Router();

/* ---------- MULTER CONFIG ---------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/services");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

/* ---------- ADD SERVICE API ---------- */
router.post("/addservice", upload.single("serviceImage"), async (req, res) => {
  try {
    console.log("✅ ADD SERVICE API HIT");

    const {
      serviceName,
      serviceDescription,
      serviceCategory,
      price,
      // duration,
      rating,
      popularity,
      ownerId,
    } = req.body;

    const service = new Service({
      serviceName,
      serviceDescription,
      serviceCategory,
      price,
      // duration,
      rating,
      popularity,
      owner: ownerId,
      image: req.file.filename,
      available: true,
    });

    await service.save();

    res.status(201).json({
      success: true,
      message: "Service added successfully",
      service,
    });
  } catch (error) {
    console.error("Add Service Error:", error);
    res.status(500).json({ message: "Add service failed" });
  }
});

export default router;
