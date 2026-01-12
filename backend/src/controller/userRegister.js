import { Router } from "express";
import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post("/userregister", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const { username, password, firstname, lastname, email, contact, address } =
      req.body || {};

    // ✅ Required validations
    if (!username) return send(res, setErrmsg(RESPONSE.REQUIRED, "username"));
    if (!email) return send(res, setErrmsg(RESPONSE.REQUIRED, "email"));
    if (!password) return send(res, setErrmsg(RESPONSE.REQUIRED, "password"));
    if (!firstname) return send(res, setErrmsg(RESPONSE.REQUIRED, "firstname"));
    if (!lastname) return send(res, setErrmsg(RESPONSE.REQUIRED, "lastname"));
    if (!contact) return send(res, setErrmsg(RESPONSE.REQUIRED, "contact"));
    if (!address) return send(res, setErrmsg(RESPONSE.REQUIRED, "address"));

    // ✅ Email validation
    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "email"));
    }

    // ✅ Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(contact)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "phone number"));
    }

    // ✅ Password validation
    const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    if (!passwordRegex.test(password)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "password"));
    }

    // ✅ Check existing user (email OR username)
    const exists = await User.findOne({
      $or: [{ email }, { username }],
    });
    if (exists) {
      return send(res, setErrmsg(RESPONSE.ALREADYEXIST, "user"));
    }

    const encryptedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      firstname,
      lastname,
      email,
      contact,
      address,
      password: encryptedPassword,
      status: "pending",
    });

    return send(res, RESPONSE.SUCCESS, {
      message: "Registration submitted. Wait for admin approval.",
    });
  } catch (err) {
    console.error("User Registration Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR));
  }
});

export default router;
