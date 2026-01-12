import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";

function AdminBookingtable() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/appointments/all"
      );
      setAppointments(res.data.data.appointments);
    } catch (error) {
      console.log("Admin Appointments Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="text-center mt-10 text-xl font-semibold">
        Loading Appointments...
      </div>
    );

  return (
    <div>
      <AdminSidebar />
      <div className="flex-1 p-8 bg-[#fff9db] min-h-screen">
        <h1 className="text-3xl font-bold text-amber-800 mb-5">
          All Salon Appointments 💇‍♀️
        </h1>

        <div className="overflow-x-auto bg-white shadow-lg rounded-xl border">
          <table className="w-full border-collapse">
            <thead className="bg-amber-500 text-white">
              <tr>
                <th className="p-3 text-left">Customer</th>
                <th className="p-3 text-left">Salon</th>
                <th className="p-3 text-left">Services</th>
                <th className="p-3 text-left">Total Price</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Date</th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id} className="border-b hover:bg-amber-50">
                  <td className="p-3">
                    {appt.userId.firstname} {appt.userId.lastname}
                    <br />
                    <small className="text-gray-600">{appt.userId.email}</small>
                  </td>

                  <td className="p-3">
                    {appt.salonId.name}
                    <br />
                    <small className="text-gray-600">
                      {appt.salonId.email}
                    </small>
                  </td>

                  <td className="p-3">
                    {appt.services.map((s) => (
                      <div key={s._id}>
                        • {s.serviceName} x {s.quantity || 1}
                      </div>
                    ))}
                  </td>

                  <td className="p-3 font-bold text-green-700">
                    ₹ {appt.totalAmount}
                  </td>

                  <td className="p-3">{appt.address}</td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm ${
                        appt.status === "pending"
                          ? "bg-gray-500"
                          : appt.status === "confirmed"
                          ? "bg-blue-500"
                          : appt.status === "in-service"
                          ? "bg-yellow-500"
                          : appt.status === "completed"
                          ? "bg-green-600"
                          : "bg-purple-500"
                      }`}
                    >
                      {appt.status}
                    </span>
                  </td>

                  <td className="p-3">
                    {new Date(appt.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}

              {appointments.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center p-4 text-gray-500">
                    No appointments available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminBookingtable;
