import React, { useEffect, useState } from "react";
import AdminSidebar from "./AdminSidebar";
import axios from "axios";
import { FiCamera } from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";

function AdminProfile() {
  const adminId = localStorage.getItem("adminId");
  const [admin, setAdmin] = useState(null);
  const [preview, setPreview] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAdmin = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/admin/profile/${adminId}`
        );

        const data = res.data.data.admin;
        setAdmin(data);

        setPreview(
          data.profileImage
            ? `http://localhost:5000/adminprofile/${data.profileImage}`
            : "https://cdn-icons-png.flaticon.com/512/9131/9131529.png"
        );
      } catch (err) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadAdmin();
  }, [adminId]);

  const updateImage = async () => {
    if (!file) return toast.error("Please select an image");

    const fd = new FormData();
    fd.append("profileImage", file);

    try {
      const res = await axios.put(
        `http://localhost:5000/api/admin/update-image/${adminId}`,
        fd,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setAdmin(res.data.data.admin);
      setPreview(
        `http://localhost:5000/adminprofile/${res.data.data.admin.profileImage}`
      );
      toast.success("Profile image updated!");
    } catch {
      toast.error("Failed to update image");
    }
  };

  if (loading || !admin) {
    return (
      <div>
        <AdminSidebar />
        <div className="min-h-screen bg-[#fffdf0] flex items-center justify-center">
          <p className="text-xl text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <AdminSidebar />
      <ToastContainer position="top-center" autoClose={2000} />

      <div className="min-h-screen bg-[#fffdf0] flex justify-center px-5 py-10">
        <div className="w-full max-w-3xl bg-white shadow-xl rounded-3xl p-8 border border-amber-300">
          {/* PROFILE IMAGE */}
          <div className="relative w-36 h-36 mx-auto mb-6">
            <img
              src={preview}
              className="w-full h-full rounded-full object-cover border-4 border-amber-500 shadow-md"
              alt="Admin DP"
            />

            <label className="absolute bottom-2 right-2 bg-amber-500 hover:bg-amber-600 p-3 rounded-full cursor-pointer shadow">
              <FiCamera className="text-white" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files[0];
                  setFile(f);
                  setPreview(URL.createObjectURL(f));
                }}
              />
            </label>
          </div>

          <button
            className="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded-lg font-semibold mb-6"
            onClick={updateImage}
          >
            Update Profile Picture
          </button>

          <h2 className="text-2xl font-bold text-center mb-4 text-amber-700">
            Admin Profile
          </h2>

          {/* INFO */}
          <div className="mt-3 text-lg space-y-4">
            <InfoBox label="Name">
              {admin.firstname} {admin.lastname}
            </InfoBox>

            <InfoBox label="Email">{admin.email}</InfoBox>

            <InfoBox label="Phone">{admin.contact || "Not Added"}</InfoBox>

            <InfoBox label="Role">{admin.role || "Administrator"}</InfoBox>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ label, children }) {
  return (
    <div className="bg-[#fff8dc] px-4 py-3 rounded-xl border border-amber-200">
      <p className="text-gray-500 text-sm font-semibold">{label}</p>
      <p className="text-gray-900 text-lg font-bold">{children}</p>
    </div>
  );
}

export default AdminProfile;
