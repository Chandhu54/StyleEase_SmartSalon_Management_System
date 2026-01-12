import React, { useEffect, useState } from "react";
import axios from "axios";
import Userdashboard from "./UserDashboard";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiEdit2,
  FiSave,
  FiCamera,
  FiUsers,
  FiCalendar,
} from "react-icons/fi";

function UserProfile() {
  const userId = localStorage.getItem("userId");

  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/user/profile/${userId}`
      );
      setUser(res.data.data.user);
    } catch (err) {
      console.log("Profile Load Error:", err);
    }
  };

  if (!user) return <p className="text-center mt-10">Loading profile...</p>;

  const profileImage = user.profileImage
    ? `http://localhost:5000${user.profileImage}`
    : "https://cdn-icons-png.flaticon.com/512/847/847969.png";

  const handleSave = async () => {
    const formData = new FormData();
    formData.append("username", user.username || "");
    formData.append("contact", user.contact || "");
    formData.append("address", user.address || "");
    formData.append("gender", user.gender || "");
    formData.append("dob", user.dob || "");

    if (imageFile) {
      formData.append("profileImage", imageFile);
    }

    try {
      const res = await axios.put(
        `http://localhost:5000/api/user/update/${userId}`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setUser(res.data.data.user);
      setEditMode(false);
      setImageFile(null);
    } catch (err) {
      console.log("Update Error:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#fff8d7] pb-10">
      <Userdashboard />

      <div className="max-w-lg mx-auto mt-10 bg-white shadow-2xl rounded-3xl p-8 border border-amber-200">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-amber-700">
            My Salon Profile ✨
          </h2>

          {!editMode ? (
            <button
              onClick={() => setEditMode(true)}
              className="bg-amber-500 text-white px-4 py-2 rounded-xl shadow flex items-center gap-2"
            >
              <FiEdit2 /> Edit
            </button>
          ) : (
            <button
              onClick={handleSave}
              className="bg-green-600 text-white px-4 py-2 rounded-xl shadow flex items-center gap-2"
            >
              <FiSave /> Save
            </button>
          )}
        </div>

        {/* Profile Image */}
        <div className="relative flex justify-center mb-6">
          <img
            src={imageFile ? URL.createObjectURL(imageFile) : profileImage}
            alt="Profile"
            className="w-36 h-36 rounded-full border-4 border-amber-400 object-cover shadow-lg"
          />

          {editMode && (
            <label className="absolute bottom-0 bg-amber-500 text-white p-2 rounded-full cursor-pointer shadow">
              <FiCamera />
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setImageFile(e.target.files[0])}
              />
            </label>
          )}
        </div>

        {/* Profile Fields */}
        <ProfileField
          label="Name"
          icon={<FiUser />}
          value={user.username || ""}
          edit={editMode}
          onChange={(val) => setUser({ ...user, username: val })}
        />

        <ProfileField
          label="Email"
          icon={<FiMail />}
          value={user.email || ""}
          disabled
        />

        <ProfileField
          label="Phone"
          icon={<FiPhone />}
          value={user.contact || ""}
          edit={editMode}
          onChange={(val) => setUser({ ...user, contact: val })}
        />

        <ProfileField
          label="Address"
          icon={<FiMapPin />}
          value={user.address || ""}
          edit={editMode}
          onChange={(val) => setUser({ ...user, address: val })}
        />

        {/* Salon-Specific Fields */}
        <ProfileField
          label="Gender"
          icon={<FiUsers />}
          value={user.gender || ""}
          edit={editMode}
          onChange={(val) => setUser({ ...user, gender: val })}
        />

        <ProfileField
          label="Date of Birth"
          icon={<FiCalendar />}
          value={user.dob || ""}
          edit={editMode}
          onChange={(val) => setUser({ ...user, dob: val })}
        />

        <ProfileField
          label="Role"
          icon={<FiUser />}
          value={user.role || "Customer"}
          disabled
        />
      </div>
    </div>
  );
}

/* Reusable Field Component */
function ProfileField({ label, icon, value, edit, onChange, disabled }) {
  return (
    <div className="bg-[#fff9e6] p-4 rounded-xl border border-amber-200 flex items-center gap-4 shadow-sm mb-4">
      <span className="text-2xl text-amber-600">{icon}</span>

      <div className="w-full">
        <p className="text-gray-600 text-sm font-semibold">{label}</p>

        {edit && !disabled ? (
          <input
            className="w-full mt-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-400"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <p className="text-lg font-bold text-gray-900">{value || "-"}</p>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
