// backend/src/controller/bookingController.js
import express from "express";
import mongoose from "mongoose";
import Booking from "../model/bookingModel.js";
import Service from "../model/serviceModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* =========================
   ⭐ PLACE BOOKING
========================= */
router.post("/place", async (req, res) => {
  try {
    const { userId, deliveryAddress } = req.body;
    if (!userId)
      return send(res, setErrmsg(RESPONSE.REQUIRED, "User ID missing"));
    if (!deliveryAddress)
      return send(res, setErrmsg(RESPONSE.REQUIRED, "Address missing"));

    const serviceItems = await Service.find({ userId }).populate("itemId");
    if (!serviceItems.length)
      return send(res, setErrmsg(RESPONSE.NO_DATA, "No services selected"));

    const validItems = serviceItems.filter((s) => s.itemId && s.itemId.ownerId);
    if (!validItems.length)
      return send(res, setErrmsg(RESPONSE.NO_DATA, "Invalid services"));

    const ownerId = validItems[0].itemId.ownerId; // single owner booking
    let totalAmount = 0;

    const items = validItems.map((s) => {
      totalAmount += s.quantity * s.itemId.price;
      return { itemId: s.itemId._id, quantity: s.quantity };
    });

    const booking = await Booking.create({
      userId,
      ownerId,
      items,
      totalAmount,
      deliveryAddress,
      status: "booked",
    });

    await Service.deleteMany({ userId }); // clear cart

    // 🔔 Admin/Owner Notification (simple)
    console.log(
      `Notification: New booking placed by user ${userId} for ₹${totalAmount}`
    );

    return send(res, RESPONSE.SUCCESS, {
      message: "Booking placed successfully",
      booking,
    });
  } catch (error) {
    console.log("Booking Place Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* =========================
   ⭐ DELETE BOOKING
========================= */
router.delete("/:bookingId", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.bookingId);
    if (!booking)
      return send(res, setErrmsg(RESPONSE.NO_DATA, "Booking not found"));
    return send(res, RESPONSE.SUCCESS, {
      message: "Booking deleted successfully",
    });
  } catch (err) {
    console.error("Delete Booking Error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* =========================
   ⭐ GET ALL BOOKINGS (Admin)
========================= */
router.get("/all", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("userId", "firstname lastname email")
      .populate("ownerId", "name email")
      .populate("items.itemId", "serviceName price")
      .sort({ createdAt: -1 });
    return send(res, RESPONSE.SUCCESS, { appointments: bookings });
  } catch (err) {
    console.log("Fetch bookings error:", err);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
