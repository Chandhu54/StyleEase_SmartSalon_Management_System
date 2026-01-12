import { Router } from "express";
import Style from "../model/serviceModel.js";
import Booking from "../model/bookingModel.js";
import Feedback from "../model/feedbackModel.js";

const router = Router();

router.get("/dashboard/:ownerId", async (req, res) => {
  try {
    const ownerId = req.params.ownerId;

    // Total styles
    const totalStyles = await Style.countDocuments({ ownerId });

    // Today's date logic
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // Today's bookings
    const todaysBookings = await Booking.find({
      ownerId,
      createdAt: { $gte: startOfDay, $lte: endOfDay },
    });

    const todaysBookingsCount = todaysBookings.length;

    // Feedback count
    const feedbackCount = await Feedback.countDocuments({ ownerId });

    // ⭐ POPULAR DISH — All Time Highest Selling
    const allBookings = await Booking.find({ ownerId }).populate(
      "styles.styleId"
    );

    let popularDish = "No bookings yet";

    if (allBookings.length > 0) {
      const totalDishSales = {};

      allBookings.forEach((booking) => {
        booking.styles.forEach((i) => {
          if (!i.styleId) return;

          const name = i.styleId.serviceName;
          const qty = i.quantity;

          totalDishSales[name] = (totalDishSales[name] || 0) + qty;
        });
      });

      popularDish = Object.keys(totalDishSales).reduce((a, b) =>
        totalDishSales[a] > totalDishSales[b] ? a : b
      );
    }

    return res.send({
      code: 200,
      message: "Dashboard Stats Loaded",
      data: {
        totalStyles,
        todaysBookingsCount,
        feedbackCount,
        popularDish,
      },
    });
  } catch (error) {
    console.log(error);
    return res.send({
      code: 500,
      message: "Server error",
    });
  }
});

export default router;
