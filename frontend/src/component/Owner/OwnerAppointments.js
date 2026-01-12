import React, { useEffect, useState } from "react";
import axios from "axios";
import OwnerDashbord from "./OwnerDashbord";
import { toast } from "react-toastify";

function OwnerAppointments() {
  const ownerId = localStorage.getItem("ownerId");
  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/booking/owner/${ownerId}`
      );
      setAppointments(res.data.data.bookings || []);
    } catch (err) {
      console.log(err);
      toast.error("Failed to load appointments");
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  const updateStatus = async (bookingId, status) => {
    try {
      await axios.put(`http://localhost:5000/api/booking/status/${bookingId}`, {
        status,
      });
      toast.success(`Status updated to ${status}`);
      loadAppointments();
    } catch (err) {
      toast.error("Status update failed");
    }
  };

  const statusColor = (status) => {
    switch (status) {
      case "booked":
        return "bg-yellow-100 text-yellow-800";
      case "accepted":
        return "bg-blue-100 text-blue-800";
      case "in-service":
        return "bg-purple-100 text-purple-800";
      case "completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-[#fff7f2]">
      <OwnerDashbord />

      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-orange-700 mb-6 text-center">
          Incoming Appointments
        </h2>

        {appointments.length === 0 ? (
          <p className="text-center text-gray-600">No appointments yet</p>
        ) : (
          appointments.map((appt) => (
            <div
              key={appt._id}
              className="bg-white rounded-xl shadow p-5 mb-4 border"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-bold">Appointment ID: {appt._id}</h3>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${statusColor(
                    appt.status
                  )}`}
                >
                  {appt.status}
                </span>
              </div>

              {/* Details */}
              <p>
                <strong>Customer:</strong> {appt.userId?.name}
              </p>

              <p>
                <strong>Service(s):</strong>{" "}
                {appt.items.map((i) => i.itemId?.serviceName).join(", ")}
              </p>

              <p>
                <strong>Total Amount:</strong> ₹{appt.totalAmount}
              </p>

              <p>
                <strong>Address:</strong> {appt.deliveryAddress}
              </p>

              {/* Actions */}
              <div className="mt-4 flex gap-3">
                {appt.status === "booked" && (
                  <button
                    onClick={() => updateStatus(appt._id, "accepted")}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500"
                  >
                    Accept
                  </button>
                )}

                {appt.status === "accepted" && (
                  <button
                    onClick={() => updateStatus(appt._id, "in-service")}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
                  >
                    Start Service
                  </button>
                )}

                {appt.status === "in-service" && (
                  <button
                    onClick={() => updateStatus(appt._id, "completed")}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-500"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default OwnerAppointments;
