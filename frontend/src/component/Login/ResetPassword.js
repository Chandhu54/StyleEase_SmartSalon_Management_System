import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

function ResetPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {
     const params = new URLSearchParams(window.location.search);
     const roleFromURL = params.get("role");

     if (!roleFromURL) {
       toast.error("Invalid reset link!");
       return;
      }

      setRole(roleFromURL);
  }, []);


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      let apiURL = "";

      if (role === "admin") {
        apiURL = "http://localhost:5000/api/admin/resetpassword";
      } else if (role === "owner") {
        apiURL = "http://localhost:5000/api/owner/resetpassword";
      } else if (role === "user") {
        apiURL = "http://localhost:5000/api/user/resetpassword";
      } else {
        toast.error("Invalid role!");
        return;
      }

      await axios.post(apiURL, {
        role,
        email,
        newPassword,
        confirmPassword,
      });

      // SUCCESS MESSAGE
      toast.success("Password Reset Successful!");

      // CLEAR FORM FIELDS
      setEmail("");
      setNewPassword("");
      setConfirmPassword("");

      // Redirect to login page after 1.5s
      setTimeout(() => {
        window.location.href = `/${role}/login`;
      }, 1500);

    } catch (error) {
      const msg = error.response?.data?.message || "Reset failed!";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(235,231,228)]">
      <ToastContainer />
      <div className="relative bg-white rounded-2xl shadow-[0_0_35px_#D6A545] w-full max-w-md p-8 border-4 border-amber-600/40">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent">
          Reset Password ({role})
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
              required
            />
          </div>

          <div className="relative">
            <label className="block font-semibold">New Password</label>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
              required
            />
            <div
              className="absolute right-4 top-10 cursor-pointer"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </div>
          </div>

          <div className="relative">
            <label className="block font-semibold">Confirm Password</label>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Re-enter Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border"
              required
            />
          </div>

          <button
            type="submit"
            disabled={!role}
            className="w-full bg-gradient-to-r from-amber-400 to-amber-700 
             text-[#2D1B0E] font-bold py-3 rounded-lg 
             disabled:opacity-50"
          >
            Reset
          </button>

          <Link to="/" className="text-amber-600 font-semibold">
            Back to Home
          </Link>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
