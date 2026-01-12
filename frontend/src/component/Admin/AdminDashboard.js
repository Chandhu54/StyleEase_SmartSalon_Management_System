import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FiHome,
  FiUsers,
  FiShoppingCart,
  FiMessageSquare,
} from "react-icons/fi";
import AdminSidebar from "./AdminSidebar";

function AdminDashboard() {
  const [stats, setStats] = useState({
    totalSalons: 0,
    totalUsers: 0,
    pendingAppointments: 0,
    totalClientReviews: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/dashboard-stats"
      );
      const data = res.data.data;

      setStats({
        totalSalons: data.totalSalons,
        totalUsers: data.totalUsers,
        pendingAppointments: data.pendingAppointments,
        totalClientReviews: data.totalClientReviews,
      });
    } catch (err) {
      console.error("Failed to load dashboard stats", err);
    }
  };


  return (
    <>
      {/* GREEN ADMIN HEADER */}
      <AdminSidebar />

      {/* CONTENT BELOW GREEN AREA */}
      <main className="bg-[#FFF4E1] min-h-screen px-6 py-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-[#14532D] mb-2">
            Analysis Overview 📊
          </h2>

          <p className="text-gray-600 mb-8">
            Live Insights of System Performance
          </p>

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-transparent via-lime-600/70 to-transparent text-white p-6 rounded-xl shadow-lg flex justify-between">
              <div>
                <h3 className="text-xl font-semibold">Total Salons</h3>
                <p className="text-3xl font-bold mt-2">0</p>
              </div>
              <FiHome size={45} />
            </div>

            <div className="bg-gradient-to-bl from-transparent via-amber-600/70 to-transparent text-white p-6 rounded-xl shadow-lg flex justify-between">
              <div>
                <h3 className="text-xl font-semibold">Total Users</h3>
                <p className="text-3xl font-bold mt-2">0</p>
              </div>
              <FiUsers size={45} />
            </div>

            <div className="bg-gradient-to-br from-transparent via-blue-600/70 to-transparent text-white p-6 rounded-xl shadow-lg flex justify-between">
              <div>
                <h3 className="text-xl font-semibold">
                  Pending Appointments
                </h3>
                <p className="text-3xl font-bold mt-2">0</p>
              </div>
              <FiShoppingCart size={45} />
            </div>

            <div className="bg-gradient-to-bl from-transparent via-orange-600/70 to-transparent text-white p-6 rounded-xl shadow-lg flex justify-between">
              <div>
                <h3 className="text-xl font-semibold">Client Reviews</h3>
                <p className="text-3xl font-bold mt-2">0</p>
              </div>
              <FiMessageSquare size={45} />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default AdminDashboard;
