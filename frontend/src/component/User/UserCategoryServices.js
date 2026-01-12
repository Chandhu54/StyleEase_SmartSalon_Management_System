import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { FiStar, FiSearch } from "react-icons/fi";
import { useParams, useNavigate } from "react-router-dom";
import CategoryList from "./CategoryList";

function UserCategoryServices() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (category) fetchCategoryServices();
  }, [category]);

  const fetchCategoryServices = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:5000/api/user/services/category/${category}`
      );

      setServices(res.data.data.services || []);
    } catch (error) {
      console.log("Service Fetch Error:", error);
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredServices = services.filter((service) =>
    service.serviceName.toLowerCase().includes(search.toLowerCase())
  );

  const bookService = (id) => {
    navigate(`/user/book-service/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#fff5f8]">
      <Userdashboard />
      <CategoryList />

      {/* Search */}
      <div className="max-w-4xl mx-auto px-4 mt-4">
        <div className="flex items-center bg-white shadow-md rounded-xl px-4 py-2">
          <FiSearch className="text-pink-600 text-xl mr-3" />
          <input
            placeholder={`Search ${category} services...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none"
          />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-center mt-4 text-pink-700">
        {category} Services
      </h2>

      {loading && <p className="text-center mt-4">Loading...</p>}
      {!loading && filteredServices.length === 0 && (
        <p className="text-center mt-4 text-red-500">No services found</p>
      )}

      {/* Services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
        {filteredServices.map((service) => (
          <div key={service._id} className="bg-white p-4 rounded-xl shadow">
            <img
              src={`http://localhost:5000/services/${service.image}`}
              alt={service.serviceName}
              className="w-full h-40 object-cover rounded-xl"
            />

            <h3 className="text-xl font-bold mt-2">{service.serviceName}</h3>

            <p className="text-green-700 font-semibold">₹{service.price}</p>

            <div className="flex mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                  key={star}
                  className={
                    star <= service.rating ? "text-yellow-400" : "text-gray-300"
                  }
                />
              ))}
            </div>

            <button
              onClick={() => bookService(service._id)}
              className="w-full mt-4 bg-pink-600 text-white py-2 rounded-xl"
            >
              Book Appointment
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserCategoryServices;
