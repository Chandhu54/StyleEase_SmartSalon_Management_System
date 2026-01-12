import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { Link } from "react-router-dom";

function TrackBookingsList() {
  const [bookings, setBookings] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/booking/user/${userId}`
      );

      setBookings(res.data.data.bookings || []);
    } catch (err) {
      console.log("Booking Load Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff0f6]">
      <Userdashboard />

      <div className="max-w-3xl mx-auto p-5">
        <h2 className="text-3xl font-bold text-pink-700 mb-5">
          Track Your Appointments 💇‍♀️
        </h2>

        {bookings.length === 0 ? (
          <p className="text-gray-600">No appointments booked yet.</p>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking._id}
              className="bg-white p-4 rounded-xl shadow mb-4 border border-pink-200"
            >
              <h3 className="font-bold text-gray-800">
                Booking ID: {booking._id}
              </h3>

              <p className="font-semibold mt-1">
                Status:{" "}
                <span className="text-pink-600 uppercase">
                  {booking.status}
                </span>
              </p>

              <p className="text-gray-600 mt-1">
                Service: {booking.serviceName}
              </p>

              <p className="text-gray-600">Date: {booking.date}</p>

              {/* View Timeline Button */}
              <Link to={`/user/track-booking/${booking._id}`}>
                <button className="mt-3 px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-lg">
                  View Live Tracking
                </button>
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TrackBookingsList;
