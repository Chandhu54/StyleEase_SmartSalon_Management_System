import React, { useState, useEffect } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function BookingForm() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const [branch, setBranch] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");

  useEffect(() => {
    // Optionally fetch user profile or preferred branch
    // fetchUserDetails();
  }, []);

  const confirmBooking = async () => {
    if (!branch || !appointmentDate || !appointmentTime) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/booking/create", {
       userId,
       ownerId: selectedService.ownerId, // IMPORTANT
       serviceId: selectedService._id,
       serviceName: selectedService.serviceName,
       date: appointmentDate,
       time: appointmentTime,
       status: "booked",
     });

      toast.success("Booking confirmed!");
      navigate("/user/booking-confirmation");
    } catch (err) {
      console.log("Booking Error:", err);
      toast.error("Booking failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#fff0f5]">
      <Userdashboard />

      <div className="max-w-xl mx-auto bg-white mt-10 p-8 rounded-2xl shadow-xl border border-pink-200">
        <h2 className="text-3xl font-bold text-pink-700 text-center mb-6">
          Confirm Your Booking 💇‍♀️
        </h2>

        <label className="text-lg font-semibold text-gray-700">
          Select Branch:
        </label>
        <input
          type="text"
          className="w-full mt-2 p-4 border rounded-xl bg-[#fff0f5] text-gray-800 outline-none focus:ring-2 focus:ring-pink-400"
          placeholder="Enter branch/location"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
        />

        <label className="text-lg font-semibold text-gray-700 mt-4">
          Select Date:
        </label>
        <input
          type="date"
          className="w-full mt-2 p-4 border rounded-xl bg-[#fff0f5] text-gray-800 outline-none focus:ring-2 focus:ring-pink-400"
          value={appointmentDate}
          onChange={(e) => setAppointmentDate(e.target.value)}
        />

        <label className="text-lg font-semibold text-gray-700 mt-4">
          Select Time:
        </label>
        <input
          type="time"
          className="w-full mt-2 p-4 border rounded-xl bg-[#fff0f5] text-gray-800 outline-none focus:ring-2 focus:ring-pink-400"
          value={appointmentTime}
          onChange={(e) => setAppointmentTime(e.target.value)}
        />

        <button
          onClick={confirmBooking}
          className="w-full mt-5 py-3 bg-pink-600 text-white rounded-xl text-lg hover:bg-pink-500"
        >
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

export default BookingForm;
