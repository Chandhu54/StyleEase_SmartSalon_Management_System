import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { FiStar, FiSearch } from "react-icons/fi";
import CategoryList from "./CategoryList";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function SalonServices() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/user/all-services"
      );
      setServices(res.data.data.services || []);
    } catch (err) {
      console.log("Service Fetch Error:", err);
      toast.error("Failed to load services");
    }
  };

  const filteredServices = services.filter((service) => {
    const text = search.toLowerCase();
    return (
      service.serviceName.toLowerCase().includes(text) ||
      service.salonName.toLowerCase().includes(text)
    );
  });

  const bookService = (serviceId, salonId) => {
    const userId = localStorage.getItem("userId");
    if (!userId) {
      toast.error("Please login first!");
      return;
    }

    navigate(`/user/book-service/${serviceId}`, {
      state: { salonId },
    });
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Userdashboard />
      <CategoryList />

      {/* SEARCH BAR */}
      <div className="max-w-4xl mx-auto px-4 mt-6">
        <div className="flex items-center bg-white shadow-md rounded-xl border border-amber-300 px-4 py-2">
          <FiSearch className="text-amber-400 text-xl mr-3" />
          <input
            type="text"
            placeholder="Search services or salons..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none text-lg text-gray-700"
          />
        </div>
      </div>

      {/* SERVICES LIST */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <h2 className="text-3xl font-bold text-amber-500 mb-6">
          Popular Salon Services 💇‍♀️
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-2xl shadow-md border border-amber-300 p-4 hover:shadow-xl transition"
            >
              <img
                src={`http://localhost:5000/services/${service.image}`}
                alt="Service"
                className={`w-full h-48 object-cover rounded-xl ${
                  !service.isAvailable ? "opacity-60" : ""
                }`}
              />

              <h3 className="text-xl font-semibold mt-3 text-amber-600">
                {service.serviceName}
              </h3>

              <p className="text-gray-700">
                <strong>Salon:</strong> {service.salonName}
              </p>

              {/* <p className="text-amber-500 font-bold text-lg mt-1">
                ₹ {service.price}
              </p> */}

              {!service.isAvailable && (
                <p className="text-red-600 font-bold mt-1 text-lg">
                  NOT AVAILABLE
                </p>
              )}

              {/* RATING */}
              <div className="flex items-center mt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar
                    key={star}
                    className={
                      star <= service.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                ))}
              </div>

              {/* BOOK BUTTON */}
              <button
                disabled={!service.isAvailable}
                onClick={() => bookService(service._id, service.salonId)}
                className={`mt-4 w-full py-3 rounded-xl text-lg ${
                  service.isAvailable
                    ? "bg-amber-400 text-white hover:bg-amber-300"
                    : "bg-gray-400 text-white cursor-not-allowed"
                }`}
              >
                {service.isAvailable ? "Book Appointment" : "Unavailable"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SalonServices;
