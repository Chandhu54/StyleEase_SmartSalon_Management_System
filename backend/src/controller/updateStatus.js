import Booking from "../model/bookingModel.js";

router.put("/update-status", async (req, res) => {
  try {
    const { bookingId, status } = req.body;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { status },
      { new: true }
    );

    res.send({
      message: "Booking Status Updated",
      status: booking.status,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: "Server Error" });
  }
});
