import { Router } from "express";
import Booking from "../model/bookingModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = Router();

/* ------------------- ADMIN — GET ALL BOOKINGS ------------------- */
router.get("/all", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "firstname lastname email contact")
      .populate("ownerId", "username email contact")
      .populate("items.itemId", "productName price image")
      .sort({ createdAt: -1 });

    return send(res, RESPONSE.SUCCESS, { bookings });
  } catch (error) {
    console.log("Admin Bookings Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
