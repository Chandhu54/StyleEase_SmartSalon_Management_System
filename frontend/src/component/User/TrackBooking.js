import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { FiCheckCircle } from "react-icons/fi";

function TrackBooking() {
  const { bookingId } = useParams();
  const [status, setStatus] = useState("");

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/booking/track?bookingId=${bookingId}`
        );
        setStatus(res.data.data.status);
      } catch (err) {
        console.log("Tracking Error:", err);
      }
    };

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, [bookingId]);

  const steps = [
    { key: "booked", label: "Appointment Booked" },
    { key: "confirmed", label: "Confirmed by Salon" },
    { key: "in-service", label: "Service in Progress" },
    { key: "completed", label: "Completed" },
  ];

  const isActive = (step) =>
    steps.findIndex((s) => s.key === status) >=
    steps.findIndex((s) => s.key === step);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-6">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-lg">
        <h2 className="text-3xl font-extrabold text-pink-700 text-center mb-4">
          Booking Tracking 💇‍♀️
        </h2>

        <div className="text-center mb-4 text-gray-600">
          Booking ID: <span className="font-bold">{bookingId}</span>
        </div>

        <div className="text-center text-pink-600 font-semibold text-lg mb-6">
          Current Status: {status.toUpperCase()}
        </div>

        {/* Tracker */}
        <div className="relative border-l-4 border-gray-300 ml-4">
          {steps.map((step) => (
            <div key={step.key} className="mb-8 ml-6 relative">
              <span
                className={`absolute -left-8 top-1 flex items-center justify-center w-6 h-6 rounded-full border-2 
                ${
                  isActive(step.key)
                    ? "bg-pink-500 border-pink-600 text-white"
                    : "bg-gray-200 border-gray-300"
                }`}
              >
                <FiCheckCircle size={16} />
              </span>

              <div
                className={`p-4 rounded-xl shadow-sm border
                ${
                  isActive(step.key)
                    ? "bg-pink-50 border-pink-400 text-pink-700 font-semibold"
                    : "bg-gray-100 border-gray-200 text-gray-600"
                }`}
              >
                {step.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrackBooking;
