import { Router } from "express";
import Owner from "../model/ownerModel.js";
import bcrypt from "bcryptjs";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    let { username, password, firstname, lastname, email, contact, address } =
      req.body || {};

    if (!username) return send(res, setErrmsg(RESPONSE.REQUIRED, "username"));
    if (!email) return send(res, setErrmsg(RESPONSE.REQUIRED, "email"));
    if (!password) return send(res, setErrmsg(RESPONSE.REQUIRED, "password"));
    if (!firstname) return send(res, setErrmsg(RESPONSE.REQUIRED, "firstname"));
    if (!lastname) return send(res, setErrmsg(RESPONSE.REQUIRED, "lastname"));
    if (!contact) return send(res, setErrmsg(RESPONSE.REQUIRED, "contact"));
    if (!address) return send(res, setErrmsg(RESPONSE.REQUIRED, "address"));

    // Email validation
    const isEmailValid = email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/);
    if (!isEmailValid) return send(res, setErrmsg(RESPONSE.INVALID, "email"));

    // Phone validation
    const isPhoneValid = contact.match(/^[6-9]\d{9}$/);
    if (!isPhoneValid)
      return send(res, setErrmsg(RESPONSE.INVALID, "phone number"));

    // Password validation
    const isStrongPassword = password.match(
      /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/
    );
    if (!isStrongPassword)
      return send(res, setErrmsg(RESPONSE.INVALID, "password"));

    // Check existing owner
    const exists = await Owner.findOne({ email });
    if (exists) return send(res, setErrmsg(RESPONSE.ALREADYEXIST, "email"));

    // Hashed password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create owner
    await Owner.create({
      username,
      firstname,
      lastname,
      email,
      contact,
      address,
      password: hashedPassword,
      status: "pending",
    });

    return send(res, RESPONSE.SUCCESS, {
      message: "Registration submitted. Wait for admin approval.",
    });
  } catch (err) {
    console.log("Owner Registration Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server error"));
  }
});

export default router;
