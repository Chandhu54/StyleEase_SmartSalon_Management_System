import React, { useState } from "react";
import { FiUploadCloud, FiStar } from "react-icons/fi";
import OwnerDashbord from "./OwnerDashbord";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function AddSalonService() {
  const [rating, setRating] = useState(0);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);

  // ⭐ Salon Service States
  const [serviceName, setServiceName] = useState("");
  const [serviceDescription, setServiceDescription] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState(""); // minutes
  const [popularity, setPopularity] = useState(0);

  // ⭐ Image Upload Handler
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  // ⭐ Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!imageFile) return toast.error("Please upload service image!");
    if (!serviceCategory) return toast.error("Select service category!");

    const formData = new FormData();
    formData.append("serviceImage", imageFile); // ⚠️ backend must accept this key
    formData.append("serviceName", serviceName);
    formData.append("serviceDescription", serviceDescription);
    formData.append("serviceCategory", serviceCategory);
    formData.append("price", price);
    formData.append("duration", duration);
    formData.append("rating", rating);
    formData.append("popularity", popularity);
    formData.append("ownerId", localStorage.getItem("ownerId"));

    try {
      await axios.post("http://localhost:5000/api/owner/addservice", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Salon Service Added Successfully!");

      // ✅ Reset form after success
      setServiceName("");
      setServiceDescription("");
      setServiceCategory("");
      setPrice("");
      setDuration("");
      setRating(0);
      setPopularity(0);
      setImageFile(null);
      setImagePreview(null);
    } catch (err) {
      console.error("Add Service Error:", err.response?.data || err);
      toast.error(err.response?.data?.message || "Error adding service");
    }
  };

  return (
    <div>
      <OwnerDashbord />
      <ToastContainer position="top-right" autoClose={2000} />

      <div className="min-h-screen bg-white flex justify-center px-4 py-6">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-xl bg-[#fffbe6] rounded-2xl p-6 shadow-xl border border-amber-700/20"
        >
          <h2 className="text-center text-2xl font-semibold text-amber-500 mb-6">
            Add New Salon Service
          </h2>

          {/* ⭐ Image Upload */}
          <label className="w-full h-48 border border-dashed border-amber-600 rounded-xl flex flex-col justify-center items-center cursor-pointer hover:bg-amber-50 transition overflow-hidden">
            {imagePreview ? (
              <img
                src={imagePreview}
                className="w-full h-full object-cover rounded-xl"
                alt="preview"
              />
            ) : (
              <>
                <FiUploadCloud className="text-amber-500 mb-2" size={36} />
                <span className="text-amber-600 text-sm">
                  Click to upload service image
                </span>
              </>
            )}
            <input
              type="file"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          {/* ⭐ Service Name */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">Service Name</label>
            <input
              type="text"
              placeholder="Enter service name"
              value={serviceName}
              onChange={(e) => setServiceName(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* ⭐ Description */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">
              Service Description
            </label>
            <textarea
              placeholder="Describe the service"
              rows="4"
              value={serviceDescription}
              onChange={(e) => setServiceDescription(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
              required
            ></textarea>
          </div>

          {/* ⭐ Category */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">Category</label>
            <select
              value={serviceCategory}
              onChange={(e) => setServiceCategory(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
              required
            >
              <option value="">Select Category</option>
              <option>Hair Cut</option>
              <option>Hair Spa</option>
              <option>Facial</option>
              <option>Waxing</option>
              <option>Manicure</option>
              <option>Pedicure</option>
              <option>Makeup</option>
              <option>Bridal</option>
              <option>Massage</option>
            </select>
          </div>

          {/* ⭐ Price */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">Price (₹)</label>
            <input
              type="number"
              placeholder="Enter service price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* ⭐ Duration */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">Duration (minutes)</label>
            <input
              type="number"
              placeholder="Eg: 30"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
              required
            />
          </div>

          {/* ⭐ Rating */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">Rating</label>
            <div className="flex space-x-1 mt-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                  key={star}
                  className={`cursor-pointer ${
                    star <= rating ? "text-amber-500" : "text-gray-400"
                  }`}
                  size={26}
                  onClick={() => setRating(star)}
                />
              ))}
            </div>
          </div>

          {/* ⭐ Popularity */}
          <div className="mt-5">
            <label className="text-amber-600 text-sm">
              Popularity (Bookings)
            </label>
            <input
              type="number"
              value={popularity}
              onChange={(e) => setPopularity(e.target.value)}
              className="w-full mt-2 bg-[#fff7cc] border border-amber-400 rounded-lg px-3 py-2"
            />
          </div>

          {/* ⭐ Submit */}
          <button
            type="submit"
            className="w-full mt-6 bg-amber-600 hover:bg-amber-500 transition text-white font-semibold py-3 rounded-xl shadow-lg"
          >
            Add Salon Service
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddSalonService;
