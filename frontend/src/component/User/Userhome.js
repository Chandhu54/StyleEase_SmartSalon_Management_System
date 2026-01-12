import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { FiStar, FiSearch } from "react-icons/fi";
import CategoryList from "./CategoryList";
import { toast } from "react-toastify";
import { addToBookingApi } from "../../utils/cartApp";
 // replace Cart API with Booking API

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Userdashboard from "../components/UserDashboard";
// import CategoryList from "../components/CategoryList";
// import { FiStar, FiSearch } from "react-icons/fi";
// import { toast } from "react-toastify";

function Userhome() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [sessions, setSessions] = useState({});

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/user/allservices");

      const data = res.data?.data?.services || [];
      setServices(data);

      const sessionObj = {};
      data.forEach((service) => {
        sessionObj[service._id] = 1;
      });
      setSessions(sessionObj);
    } catch (error) {
      console.log("Fetch Error:", error);
      toast.error("Failed to load services");
    }
  };

  const filteredServices = services.filter((service) => {
    const text = search.toLowerCase();
    return (
      service.serviceName?.toLowerCase().includes(text) ||
      service.salonName?.toLowerCase().includes(text)
    );
  });

  return (
    <div className="min-h-screen bg-[#ffffce]">
      <Userdashboard />
      <CategoryList />

      {/* SEARCH BAR */}
      <div className="max-w-4xl mx-auto px-4 mt-6">
        <div className="flex items-center bg-white shadow-md rounded-xl border border-amber-300 px-4 py-2">
          <FiSearch className="text-amber-600 text-xl mr-3" />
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
        <h2 className="text-3xl font-bold text-amber-700 mb-6">
          Available Salon Services 💇‍♀️
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-2xl shadow-md border border-amber-300 p-4"
            >
              <img
                src={`http://localhost:5000/services/${service.image}`}
                alt={service.serviceName}
              />

              <p>₹ {service.price}</p>

              <h3 className="text-xl font-semibold mt-3 text-amber-800">
                {service.serviceName}
              </h3>

              <p className="text-gray-700">
                <strong>Salon:</strong> {service.salonName}
              </p>

              <p className="text-amber-600 font-bold text-lg mt-1">
                ₹ {service.servicePrice}
              </p>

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

              <button
                className="mt-4 w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-500"
                onClick={() => toast.success("Service booked successfully")}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Userhome;

