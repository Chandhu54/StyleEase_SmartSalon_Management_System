import React, { useEffect, useState } from "react";
import Navbar from "../../component/Navbar";
import axios from "axios";

function BookingPage() {
  const userId = localStorage.getItem("userId");
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/bookings/${userId}`
        );
        setBookings(res.data.bookings);
      } catch (err) {
        console.log("Error loading bookings:", err);
      }
    };
    loadBookings();
  }, [userId]);

  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-[#FFF4E1] p-6">
        <h1 className="text-3xl font-bold text-[#B77A3E] mb-6">My Bookings</h1>
        {bookings.length === 0 ? (
          <p className="text-gray-700">You have no appointments yet.</p>
        ) : (
          <div className="grid gap-4">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
              >
                <div>
                  <p className="font-bold text-lg">{booking.serviceName}</p>
                  <p className="text-gray-600">
                    {booking.date} at {booking.time}
                  </p>
                  <p className="text-gray-500">
                    Stylist: {booking.stylistName}
                  </p>
                </div>
                <span className="text-[#B77A3E] font-semibold">
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingPage;
