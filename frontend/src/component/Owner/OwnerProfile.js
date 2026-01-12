// frontend/src/component/Owner/OwnerProfile.jsx
import React, { useEffect, useState } from "react";
import OwnerDashbord from "./OwnerDashbord";
import axios from "axios";
import { FiCamera } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function OwnerProfile() {
  const ownerId = localStorage.getItem("ownerId");
  const [profile, setProfile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch salon owner profile
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/owner/profile/${ownerId}`
        );

        const owner = res.data.data.owner;
        setProfile(owner);

        // Set preview: either saved profileImage or default avatar
        if (owner.profileImage) {
          setImagePreview(
            `http://localhost:5000/profile/${owner.profileImage}`
          );
        } else {
          setImagePreview(
            "https://cdn-icons-png.flaticon.com/512/847/847969.png"
          );
        }
      } catch (err) {
        console.log(err);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    if (ownerId) loadProfile();
  }, [ownerId]);

  // Update profile picture
  const updatePic = async () => {
    if (!imageFile) {
      toast.error("Please choose an image first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("profileImage", imageFile);

      const res = await axios.put(
        `http://localhost:5000/api/owner/update-profile-image/${ownerId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const updated = res.data.data.owner;
      setProfile(updated);
      setImagePreview(`http://localhost:5000/profile/${updated.profileImage}`);

      toast.success("Profile picture updated successfully!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to update profile picture");
    }
  };

  if (loading || !profile) {
    return (
      <div>
        <OwnerDashbord />
        <div className="min-h-screen bg-[#f3e5f5] flex items-center justify-center">
          <p className="text-xl text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <OwnerDashbord />
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="min-h-screen bg-[#f3e5f5] flex justify-center px-5 py-10">
        <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-8 border border-purple-300">
          {/* Profile Photo */}
          <div className="relative w-36 h-36 mx-auto mb-6">
            <img
              src={imagePreview}
              className="w-full h-full rounded-full object-cover border-4 border-purple-500 shadow-md"
              alt="Owner DP"
            />

            {/* Camera button */}
            <label className="absolute bottom-2 right-2 bg-purple-500 hover:bg-purple-600 p-3 rounded-full cursor-pointer shadow">
              <FiCamera className="text-white" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (!file) return;
                  setImageFile(file);
                  setImagePreview(URL.createObjectURL(file));
                }}
              />
            </label>
          </div>

          <button
            className="w-full bg-purple-600 hover:bg-purple-500 text-white py-2 rounded-lg font-semibold mb-6"
            onClick={updatePic}
          >
            Update Profile Picture
          </button>

          <h2 className="text-2xl font-bold text-center mb-4 text-purple-700">
            My Salon Profile
          </h2>

          {/* INFO BOXES */}
          <div className="mt-3 text-lg space-y-4">
            <InfoRow label="Owner Name">
              {profile.firstname} {profile.lastname}
            </InfoRow>
            <InfoRow label="Email">{profile.email}</InfoRow>
            <InfoRow label="Phone">{profile.contact}</InfoRow>
            <InfoRow label="Salon Name">{profile.username}</InfoRow>
            <InfoRow label="Salon Address">{profile.address}</InfoRow>
            <InfoRow label="Working Hours">
              {profile.workingHours || "24"}
            </InfoRow>
            <InfoRow label="Services Offered">
              {profile.services?.length
                ? profile.services.join(", ")
                : "Haircut, Hair Coloring, Facial, Manicure, Pedicure, Bridal Makeup, Massage, Spa"}
            </InfoRow>
          </div>
        </div>
      </div>
    </div>
  );
}

// InfoRow component
function InfoRow({ label, children }) {
  return (
    <div className="bg-[#f8f1fc] px-4 py-3 rounded-xl border border-purple-200">
      <p className="text-gray-500 text-sm font-semibold">{label}</p>
      <p className="text-gray-900 text-lg font-bold">{children}</p>
    </div>
  );
}

export default OwnerProfile;
