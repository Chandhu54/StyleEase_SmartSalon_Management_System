import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./AdminSidebar";

function AdminClientReviews() {
  const [clientReviews, setClientReviews] = useState([]);

  useEffect(() => {
    loadClientReviews();
  }, []);

  const loadClientReviews = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/clientReviews/admin/all"
      );
      setClientReviews(res.data.data.clientReviews || []);
    } catch (err) {
      console.error("ClientReviews Fetch Error:", err);
    }
  };

  return (
    <div >
      {/* Sidebar */}
      <AdminSidebar />

      {/* Content */}
      <div className="flex-1 p-6 bg-[#f7f7f7] min-h-screen">
        <h2 className="text-3xl font-bold mb-5 text-blue-700">All ClientReviews</h2>

        {clientReviews.length === 0 ? (
          <p className="text-gray-600">No clientReviews found.</p>
        ) : (
          clientReviews.map((fb) => (
            <div
              key={fb._id}
              className="bg-white p-4 rounded-xl shadow mb-4 border border-gray-200"
            >
              <p>
                <strong>User:</strong> {fb.userId?.username || "Unknown User"}
              </p>

              <p>
                <strong>Owner:</strong>{" "}
                {fb.ownerId?.username || "Unknown Owner"}
              </p>

              <p>
                <strong>Rating:</strong>{" "}
                <span className="text-yellow-500 font-bold">
                  {fb.rating} ⭐
                </span>
              </p>

              <p className="mt-2">
                <strong>Message:</strong> {fb.message}
              </p>

              <p className="text-sm text-gray-500 mt-2">
                {new Date(fb.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AdminClientReviews;
