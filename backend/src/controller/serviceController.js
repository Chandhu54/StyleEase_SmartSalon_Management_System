import express from "express";
import Booking from "../model/bookingModel.js";
import Cart from "../model/cartModel.js";
import { send, setErrmsg } from "../helper/responseHelper.js";
import { RESPONSE } from "../config/global.js";

const router = express.Router();

/* ---------------------------------------------------
   ⭐ PLACE BOOKING (REQUIRES DELIVERY ADDRESS)
---------------------------------------------------- */
router.post("/place", async (req, res) => {
  try {
    const { userId, deliveryAddress } = req.body;

    if (!userId) {
      return send(res, setErrmsg(RESPONSE.REQUIRED, "User ID missing"));
    }

    if (!deliveryAddress || deliveryAddress.trim() === "") {
      return send(
        res,
        setErrmsg(RESPONSE.REQUIRED, "Delivery address missing")
      );
    }

    let cartItems = await Cart.find({ userId }).populate("itemId");

    if (cartItems.length === 0) {
      return send(res, setErrmsg(RESPONSE.NO_DATA, "Cart is empty"));
    }

    const validCartItems = cartItems.filter((c) => c.itemId !== null);

    let items = [];
    let totalAmount = 0;
    let ownerId = null;

    validCartItems.forEach((c) => {
      items.push({
        itemId: c.itemId._id,
        quantity: c.quantity,
      });

      totalAmount += c.quantity * c.itemId.price;
      ownerId = c.itemId.ownerId;
    });

    const booking = await Booking.create({
      userId,
      ownerId,
      items,
      totalAmount,
      deliveryAddress,
    });

    await Cart.deleteMany({ userId });

    return send(res, RESPONSE.SUCCESS, {
      message: "Booking placed successfully",
      booking,
    });
  } catch (error) {
    console.log("Booking Place Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — View Own Bookings
---------------------------------------------------- */
router.get("/owner/:ownerId", async (req, res) => {
  try {
    const bookings = await Booking.find({ ownerId: req.params.ownerId })
      .populate("userId")
      .populate("items.itemId");

    return send(res, RESPONSE.SUCCESS, { bookings });
  } catch (error) {
    console.log("Owner Bookings Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — Change Basic Status
---------------------------------------------------- */
router.put("/status/:bookingId", async (req, res) => {
  try {
    const { status } = req.body;

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return send(res, setErrmsg(RESPONSE.INVALID, "Invalid status"));
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.bookingId,
      { status },
      { new: true }
    );

    return send(res, RESPONSE.SUCCESS, { booking });
  } catch (error) {
    console.log("Status Update Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ OWNER — Advanced Status Flow
---------------------------------------------------- */
router.put("/update-status", async (req, res) => {
  try {
    const { bookingId, status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );

    return send(res, RESPONSE.SUCCESS, "Booking status updated");
  } catch (error) {
    console.log(error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ USER — View All Own Bookings
---------------------------------------------------- */
router.get("/user/:userId", async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.params.userId })
      .populate("items.itemId")
      .populate("ownerId");

    return send(res, RESPONSE.SUCCESS, { bookings });
  } catch (error) {
    console.log("User Bookings Error:", error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

/* ---------------------------------------------------
   ⭐ USER — Track Booking
---------------------------------------------------- */
router.get("/track", async (req, res) => {
  try {
    const booking = await Booking.findById(req.query.bookingId);
    return send(res, RESPONSE.SUCCESS, { status: booking.status });
  } catch (error) {
    console.log(error);
    return send(res, setErrmsg(RESPONSE.UNKNOWN_ERROR, "Server Error"));
  }
});

export default router;
