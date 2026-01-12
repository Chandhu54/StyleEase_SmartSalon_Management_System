import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/helper/database.js";
import router from "./router.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

/* =======================
   FIX __dirname (ESM)
======================= */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* =======================
   MIDDLEWARE
======================= */
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* =======================
   DATABASE
======================= */
connectDB();

/* =======================
   ROUTES
======================= */
router(app);

/* =======================
   STATIC FILES (IMPORTANT)
======================= */
// 🔥 THIS IS THE MAIN FIX
// app.use(
//   "/services",
//   express.static(path.join(__dirname, "uploads/services"))
// );

// (keep others if you really use them)
app.use("/products", express.static(path.join(__dirname, "public/products")));
app.use("/profile", express.static(path.join(__dirname, "public/profile")));
app.use("/adminprofile", express.static(path.join("public/adminprofile")));

app.use(
  "/services",
  express.static(path.join(__dirname, "uploads/services"))
);

/* =======================
   SERVER START
======================= */
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
