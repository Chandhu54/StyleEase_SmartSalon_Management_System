import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { FiRefreshCcw } from "react-icons/fi";
import AdminSidebar from "./AdminSidebar";

function AdminComplaint() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/contact/all");

      console.log("API RESPONSE:", res.data);

      // BACKEND RETURNS → data: { contacts: [...] }
      if (res.data?.data?.contacts && Array.isArray(res.data.data.contacts)) {
        setComplaints(res.data.data.contacts);
      } else {
        console.warn("No contacts array found");
        setComplaints([]);
      }
    } catch (err) {
      console.error("Error fetching complaints:", err);
      setComplaints([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  return (
    <div className="min-h-screen bg-amber-50">
      <AdminSidebar />

      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-amber-700 text-center mb-8"
        >
          Customer Complaints
        </motion.h1>

        {/* Refresh Button */}
        <div className="flex justify-end mb-4">
          <button
            onClick={fetchComplaints}
            className="flex items-center gap-2 bg-amber-600 text-white px-4 py-2 rounded-xl"
          >
            <FiRefreshCcw /> Refresh
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-600">Loading complaints...</p>
        ) : complaints.length === 0 ? (
          <p className="text-center text-gray-600">No complaints found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {complaints.map((c) => (
              <motion.div
                key={c._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-2xl shadow-lg border-2 border-amber-300/40"
              >
                <h2 className="text-xl font-bold text-amber-700 mb-2">
                  {c.name}
                </h2>

                <p className="text-gray-700">
                  📧 <strong>Email:</strong> {c.email}
                </p>

                <p className="text-gray-700">
                  📞 <strong>Phone:</strong> {c.phone}
                </p>

                <p className="mt-3 text-gray-800 bg-amber-50 p-3 rounded-xl">
                  {c.message}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  {new Date(c.createdAt).toLocaleString()}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminComplaint;
