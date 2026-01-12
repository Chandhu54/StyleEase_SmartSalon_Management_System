// frontend/src/component/Owner/OwnerView.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import OwnerDashbord from "./OwnerDashbord";
import { toast } from "react-toastify";
import DeleteConfirm from "./DeleteConfirm";
import { useNavigate } from "react-router-dom";

function OwnerView() {
  const [services, setServices] = useState([]);
  const [deleteId, setDeleteId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const fetchServices = async () => {
    try {
      const ownerId = localStorage.getItem("ownerId");

      const res = await axios.get(
        `http://localhost:5000/api/owner/services?ownerId=${ownerId}`
      );

      setServices(res.data.data.services);
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Failed to load services");
    }
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/owner/service/${deleteId}`);

      toast.success("Service deleted successfully!");
      fetchServices();
    } catch (error) {
      console.error(error);
      toast.error("Error deleting service!");
    }

    setShowConfirm(false);
  };


  const toggleAvailability = async (serviceId, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/api/owner/service-availability/${serviceId}`,
        { available: newStatus }
      );

      toast.success(
        newStatus
          ? "Service marked as Available"
          : "Service marked as Unavailable"
      );

      fetchServices();
    } catch (error) {
      toast.error("Availability update failed!");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div>
      <OwnerDashbord />

      <DeleteConfirm
        show={showConfirm}
        onConfirm={confirmDelete}
        onCancel={() => setShowConfirm(false)}
      />

      <div className="min-h-screen bg-[#fff0f5] px-8 py-10">
        <h1 className="text-center text-3xl font-semibold text-pink-600 mb-10">
          Your Salon Services
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {services.map((service) => (
            <div
              key={service._id}
              className="relative bg-white rounded-xl shadow-lg border border-pink-400 p-3"
            >
              <img
                src={`http://localhost:5000/services/${service.image}`}
                alt={service.serviceName}
                className="rounded-lg w-full h-40 object-cover"
              />

              <p className="mt-3 text-center text-sm bg-[#ffe6f0] rounded-full py-1">
                {service.serviceCategory}
              </p>

              <h2 className="text-center text-lg font-bold mt-2">
                {service.serviceName}
              </h2>

              <p className="text-center text-gray-600">₹{service.price}</p>

              {service.available ? (
                <p className="text-center text-green-600 font-semibold">
                  ✔ Available
                </p>
              ) : (
                <p className="text-center text-red-600 font-semibold">
                  ✖ Unavailable
                </p>
              )}

              <div className="absolute top-2 right-2 flex gap-2">
                <button
                  onClick={() => navigate(`/owner/edit-service/${service._id}`)}
                  className="bg-white p-2 rounded-full shadow"
                >
                  <FiEdit className="text-blue-600" size={20} />
                </button>

                <button
                  onClick={() => handleDelete(service._id)}
                  className="bg-white p-2 rounded-full shadow"
                >
                  <FiTrash2 className="text-red-600" size={20} />
                </button>
              </div>

              <button
                onClick={() =>
                  toggleAvailability(service._id, !service.available)
                }
                className={`mt-3 w-full py-2 rounded-lg text-white ${
                  service.available ? "bg-red-500" : "bg-green-500"
                }`}
              >
                {service.available ? "Mark Unavailable" : "Mark Available"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OwnerView;
