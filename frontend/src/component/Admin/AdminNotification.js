import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import AdminSidebar from "./AdminSidebar";

function AdminNotification() {
  const [data, setData] = useState({
    owners: [],
    users: [],
  });

  useEffect(() => {
    getRequests();
  }, []);

  // Fetch both Owner + User requests
  const getRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/viewnotification"
      );

      setData({
        owners: res.data.data.owners || [],
        users: res.data.data.users || [],
      });
    } catch (err) {
      toast.error("Failed to load requests");
    }
  };

  /* OWNER APPROVAL / REJECTION */

  const handleOwnerApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/owners/${id}/approve`);
      toast.success("Owner Approved");

      setData((prev) => ({
        ...prev,
        owners: prev.owners.filter((o) => o._id !== id),
      }));
    } catch (err) {
      toast.error("Failed to approve owner");
    }
  };

  const handleOwnerReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/owners/${id}/reject`);
      toast.success("Owner Rejected");

      setData((prev) => ({
        ...prev,
        owners: prev.owners.filter((o) => o._id !== id),
      }));
    } catch (err) {
      toast.error("Failed to reject owner");
    }
  };

  /* USER APPROVAL / REJECTION */

  const handleUserApprove = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${id}/approve`);
      toast.success("User Approved");

      setData((prev) => ({
        ...prev,
        users: prev.users.filter((u) => u._id !== id),
      }));
    } catch (err) {
      toast.error("Failed to approve user");
    }
  };

  const handleUserReject = async (id) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/users/${id}/reject`);
      toast.success("User Rejected");

      setData((prev) => ({
        ...prev,
        users: prev.users.filter((u) => u._id !== id),
      }));
    } catch (err) {
      toast.error("Failed to reject user");
    }
  };

  return (
    <div>
      <AdminSidebar />

      <div className="p-4 sm:p-6 w-full">
        {/* ================== OWNERS ================== */}
        <h2 className="text-3xl font-bold mb-6">Pending Owner Requests</h2>

        {data.owners.length === 0 ? (
          <p className="text-gray-600">No pending owner requests</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.owners.map((o) => (
              <div
                key={o._id}
                className="p-4 border rounded-xl shadow bg-white"
              >
                <h3 className="font-bold text-lg">{o.username}</h3>
                <p>Email: {o.email}</p>
                <p>Phone: {o.contact}</p>

                <div className="mt-3 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleOwnerApprove(o._id)}
                    className="bg-green-600 text-white px-4 py-2 rounded w-full"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleOwnerReject(o._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded w-full"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================== USERS ================== */}
        <h2 className="text-3xl font-bold mt-10 mb-6">Pending User Requests</h2>

        {data.users.length === 0 ? (
          <p className="text-gray-600">No pending user requests</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.users.map((u) => (
              <div
                key={u._id}
                className="p-4 border rounded-xl shadow bg-white"
              >
                <h3 className="font-bold text-lg">{u.username}</h3>
                <p>Email: {u.email}</p>
                <p>Phone: {u.contact}</p>

                <div className="mt-3 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => handleUserApprove(u._id)}
                    className="bg-green-600 text-white px-4 py-2 rounded w-full"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => handleUserReject(u._id)}
                    className="bg-red-600 text-white px-4 py-2 rounded w-full"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminNotification;
