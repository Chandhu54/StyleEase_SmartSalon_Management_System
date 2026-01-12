import React, { useEffect, useState } from "react";
import OwnerDashbord from "./OwnerDashbord";
import axios from "axios";

function Dashbord() {
  const ownerId = localStorage.getItem("ownerId");

  const [stats, setStats] = useState({
    totalServices: 0,
    todaysAppointments: 0,
    feedbackCount: 0,
    popularService: "Loading...",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/owner/dashboard/${ownerId}`
      );

      // 🔁 Mapping backend data to salon terms
      setStats({
        totalServices: res.data.data.totalItems,
        todaysAppointments: res.data.data.todaysBookingsCount,
        feedbackCount: res.data.data.feedbackCount,
        popularService: res.data.data.popularDish,
      });
    } catch (err) {
      console.log("Dashboard Error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="bg-amber-100 min-h-screen">
        <OwnerDashbord />
        <p className="text-center text-lg mt-10">Loading dashboard...</p>
      </div>
    );

  return (
    <div className="bg-amber-100 min-h-screen w-full">
      <OwnerDashbord />

      <div className="p-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Total Services */}
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">
            Total Services
          </h3>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {stats.totalServices}
          </p>
        </div>

        {/* Today's Appointments */}
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">
            Today’s Appointments
          </h3>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {stats.todaysAppointments}
          </p>
        </div>

        {/* Customer Feedback */}
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-700">
            Customer Feedback
          </h3>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {stats.feedbackCount}
          </p>
        </div>

        {/* Popular Service */}
        <div className="bg-white p-5 rounded-xl shadow-md border border-gray-200 flex flex-col">
          <h3 className="text-lg font-semibold text-gray-700">
            Popular Service Today
          </h3>
          <p className="text-xl font-bold text-amber-700 mt-2">
            {stats.popularService}
          </p>
          <span className="text-sm text-gray-500 mt-1">
            Most booked service
          </span>
        </div>
      </div>
    </div>
  );
}

export default Dashbord;
