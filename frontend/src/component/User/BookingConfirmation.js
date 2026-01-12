import React from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BookingConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get booking info passed from Book Now page
  const { booking } = location.state || {};

  return (
    <div className="min-h-screen bg-[#fff0f5] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-4xl font-bold text-pink-700 mb-4">
        Booking Confirmed 💇‍♀️
      </h1>

      {booking ? (
        <>
          <p className="text-xl text-gray-700 mb-2">
            Your appointment has been successfully booked!
          </p>

          <p className="text-gray-600 mb-6">
            <strong>Booking ID:</strong> {booking._id} <br />
            <strong>Total Amount:</strong> ₹{booking.totalAmount} <br />
            <strong>Status:</strong> {booking.status.toUpperCase()}
          </p>
        </>
      ) : (
        <p className="text-gray-700 mb-6">Booking details not available.</p>
      )}

      <button
        className="px-6 py-3 bg-pink-600 text-white rounded-xl text-lg hover:bg-pink-500"
        onClick={() => navigate("/user/home")}
      >
        Go Back to Home
      </button>
    </div>
  );
}

export default BookingConfirmation;
