// frontend/src/component/User/UserProfile.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import { FiCamera } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UserProfile() {
  const userId = localStorage.getItem("userId");

  const [profile, setProfile] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ===============================
      LOAD PROFILE
  ================================ */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/user/profile/${userId}`
        );
        
        console.log("PROFILE RESPONSE =", res.data);

        const user =
          res.data?.data?.user || res.data?.user || res.data?.data || null;

        if (!user) {
          throw new Error("No user returned");
        }

        setProfile(user);

        setProfile(user);

        if (user.profileImage) {
          setImagePreview(`http://localhost:5000${user.profileImage}`);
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

    if (userId) loadProfile();
  }, [userId]);

  /* ===============================
      UPDATE PROFILE IMAGE
  ================================ */
  const updatePic = async () => {
    if (!imageFile) {
      toast.error("Please choose an image first");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("profileImage", imageFile);

      const res = await axios.put(
        `http://localhost:5000/api/user/update-profile-image/${userId}`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const updated = res.data.data.user;
      setProfile(updated);
      setImagePreview(`http://localhost:5000${updated.profileImage}`);

      toast.success("Profile picture updated successfully!");
    } catch (err) {
      console.log(err);
      toast.error("Failed to update profile picture");
    }
  };

  /* ===============================
      LOADING STATE
  ================================ */
  if (loading) {
    return (
      <div>
        <Userdashboard />
        <div className="min-h-screen bg-[#fff8d7] flex items-center justify-center">
          <p className="text-xl text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div>
        <Userdashboard />
        <div className="min-h-screen bg-[#fff8d7] flex items-center justify-center">
          <p className="text-xl text-red-600">Failed to load profile ❌</p>
        </div>
      </div>
    );
  }


  return (
    <div>
      <Userdashboard />
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="min-h-screen bg-[#fff8d7] flex justify-center px-5 py-10">
        <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-8 border border-amber-300">
          {/* PROFILE IMAGE */}
          <div className="relative w-36 h-36 mx-auto mb-6">
            <img
              src={imagePreview}
              className="w-full h-full rounded-full object-cover border-4 border-amber-500 shadow-md"
              alt="User DP"
            />

            {/* CAMERA BUTTON */}
            <label className="absolute bottom-2 right-2 bg-amber-500 hover:bg-amber-600 p-3 rounded-full cursor-pointer shadow">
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
            className="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-lg font-semibold mb-6"
            onClick={updatePic}
          >
            Update Profile Picture
          </button>

          <h2 className="text-2xl font-bold text-center mb-4 text-amber-700">
            My Profile
          </h2>

          {/* USER INFO BOXES */}
          <div className="mt-3 text-lg space-y-4">
            <InfoRow label="Name">{profile.username}</InfoRow>
            <InfoRow label="Email">{profile.email}</InfoRow>
            <InfoRow label="Phone">{profile.contact || "Not Added"}</InfoRow>
            <InfoRow label="Address">{profile.address || "Not Added"}</InfoRow>
            <InfoRow label="Gender">{profile.gender || "Not Added"}</InfoRow>
            <InfoRow label="Date of Birth">
              {profile.dob || "Not Added"}
            </InfoRow>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===============================
   REUSABLE ROW COMPONENT
================================ */
function InfoRow({ label, children }) {
  return (
    <div className="bg-[#fff4c9] px-4 py-3 rounded-xl border border-amber-200">
      <p className="text-gray-500 text-sm font-semibold">{label}</p>
      <p className="text-gray-900 text-lg font-bold">{children}</p>
    </div>
  );
}

export default UserProfile;
