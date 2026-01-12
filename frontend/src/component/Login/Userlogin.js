import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

function Userlogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("All fields are required");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/user/userlogin", 
        {
          email,
          password,
        });

      toast.success(res.data.message);

      // Store userId
      if (res.data.data?.token) {
        localStorage.setItem("userToken", res.data.data.token);
      }
      localStorage.setItem("userId", res.data.data.userId);

      setEmail("");
      setPassword("");

      setTimeout(() => {
        navigate("/user/home");
      }, 1500);

    } catch (err) {
      const msg =
        err.response?.data?.message || "Login failed. Try again later.";
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(235,231,228)]">
      <ToastContainer />
      <div className="relative bg-white rounded-2xl shadow-[0_0_35px_#D6A545] w-full max-w-md p-8 border-4 border-amber-600/40">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_#D6A545]">
          User Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-500"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Password
            </label>

            <input
              type={showPass ? "text" : "password"}
              required
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-500 focus:ring-2 focus:ring-amber-500 focus:outline-none"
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
              to="/resetpassword?role=user"
              className="text-amber-600 font-semibold hover:underline"
            >
              Click here
            </Link>
          </p>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-400 to-amber-700 text-[#2D1B0E] font-bold py-3 rounded-lg shadow-lg hover:scale-105 transition border border-amber-600"
          >
            Login
          </button>

          {/* Register Link */}
          <p className="text-center mt-4 text-[#2D1B0E]">
            Don’t have an account?{" "}
            <Link
              to="/user/register"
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

export default Userlogin;
