import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Ownerlogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/owner/login", {
        email,
        password,
      });

      toast.success("Login Successful!");

      // Save token if backend returns one
toast.success("Login Successful!");

if (res.data.data?.token) {
  localStorage.setItem("ownerToken", res.data.data.token);
}
localStorage.setItem("ownerId", res.data.data.ownerId);

navigate("/owner/dashboardAnaylis");

    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Invalid email or password");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(235,231,228)]">
      <ToastContainer />
      <div className="relative bg-white rounded-2xl shadow-[0_0_35px_#D6A545] w-full max-w-md p-8 border-4 border-amber-600/40">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_#D6A545]">
          Owner Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Password
            </label>

            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />

            <div
              className="absolute right-4 top-11 text-amber-700 cursor-pointer"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </div>
          </div>

          {/* Forgot password */}
          <p className="text-center mt-4 text-[#2D1B0E]">
            Forgot password?{" "}
            <Link
             to="/resetpassword?role=owner"
              className="text-amber-600 font-semibold hover:underline"
            >
              Click here
            </Link>
          </p>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-400 to-amber-700 text-[#2D1B0E] font-bold py-3 rounded-lg shadow-lg hover:scale-105 transition border border-amber-600"
          >
            Login
          </button>

          {/* Register */}
          <p className="text-center mt-4 text-[#2D1B0E]">
            Don’t have an account?{" "}
            <Link
              to="/owner/register"
              className="text-amber-600 font-semibold hover:underline"
            >
              Register here
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Ownerlogin;
