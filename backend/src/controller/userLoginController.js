console.log("✅ userLoginController loaded");

import { Router } from "express";
import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post("/userlogin", async (req, res) => {
  try {
    console.log("USER LOGIN API HIT");

    const { email, password } = req.body;

    if (!email || !password) {
      return send(res, setErrmsg(RESPONSE.REQURIED, "email or password"));
    }

    const user = await User.findOne({ email });
    if (!user) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "User not found"));
    }

    if (user.status !== "approved") {
      return send(
        res,
        setErrmsg(RESPONSE.INVALID, "Your account is not approved by admin yet")
      );
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid password"));
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || "secretkey",
      { expiresIn: "1d" }
    );

    return send(res, RESPONSE.SUCCESS, {
      message: "Login successful",
      data: {
        token,
        userId: user._id,
      },
    });
  } catch (err) {
    console.log("User Login Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
