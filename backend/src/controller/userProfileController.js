import express from "express";
import mongoose from "mongoose";
import User from "../model/userModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* ===============================
   GET USER PROFILE
================================ */
router.get("/profile/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    // ✅ VALIDATION (CRITICAL)
    if (!userId || !mongoose.Types.ObjectId.isValid(userId)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid user ID"));
    }

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "User not found"));
    }

    return send(res, RESPONSE.SUCCESS, { user });
  } catch (error) {
    console.log("User Profile Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
