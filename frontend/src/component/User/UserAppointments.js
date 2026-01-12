import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";

function UserAppointments() {
  const [appointments, setAppointments] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/appointment/user/${userId}`
      );
      setAppointments(res.data.data.appointments || []);
    } catch (err) {
      console.log("Appointment Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#ffffce]">
      <Userdashboard />

      <div className="max-w-3xl mx-auto p-5">
        <h2 className="text-3xl font-bold text-amber-700 mb-5">
          My Appointments 💇‍♀️
        </h2>

        {appointments.length === 0 ? (
          <p className="text-lg text-gray-600">No appointments booked yet.</p>
        ) : (
          appointments.map((appt) => (
            <div key={appt._id} className="p-4 bg-white rounded-xl shadow mb-4">
              <h3 className="font-bold text-lg">Appointment ID: {appt._id}</h3>

              <p className="mt-1">
                <strong>Service:</strong> {appt.serviceName}
              </p>

              <p>
                <strong>Salon:</strong> {appt.salonName}
              </p>

              <p>
                <strong>Stylist:</strong> {appt.stylistName || "Assigned Soon"}
              </p>

              <p>
                <strong>Date:</strong>{" "}
                {new Date(appt.date).toLocaleDateString()}
              </p>

              <p>
                <strong>Time:</strong> {appt.timeSlot}
              </p>

              <p className="font-semibold mt-1">
                Status: <span className="text-green-700">{appt.status}</span>
              </p>

              <p className="mt-2 font-bold text-green-700">
                Amount Paid: ₹{appt.price}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserAppointments;
