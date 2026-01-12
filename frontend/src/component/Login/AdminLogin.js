import React, { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin/login",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );

      console.log("Backend Response:", response.data);

      const result = response.data.data;

      if (result && result.token) {
        localStorage.setItem("adminToken", result.token);
        localStorage.setItem("adminEmail", result.admin.email);

        
        localStorage.setItem("adminId", result.admin._id);

        toast.success("Login Successful!", {
          position: "top-right",
          autoClose: 1500,
          theme: "colored",
        });

        setTimeout(() => {
          navigate("/admin/analysis");
        }, 1600);
      } else {
        toast.error("Invalid Login Response!", {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        });
      }
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);

      const msg = error.response?.data?.message || "Invalid Email or Password!";
      toast.error(msg, {
        position: "top-right",
        autoClose: 3000,
        theme: "colored",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[rgb(235,231,228)]">
      <ToastContainer />

      <div className="relative bg-white rounded-2xl shadow-[0_0_35px_#D6A545] w-full max-w-md p-8 border-4 border-amber-600/40">
        <h2 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent drop-shadow-[0_0_12px_#D6A545]">
         Admin Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-400 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />
          </div>

          <div className="relative">
            <label className="block text-[#2D1B0E] font-semibold mb-2">
              Password
            </label>
            <input
              type={showPass ? "text" : "password"}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-amber-400 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              required
            />

            <div
              className="absolute right-4 top-11 text-amber-700 cursor-pointer"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </div>
          </div>

          <p className="text-center mt-4 text-[#2D1B0E]">
            forgot password?{" "}
            <Link
              to="/resetpassword?role=admin"
              className="text-amber-600 font-semibold hover:underline"
            >
              Reset here
            </Link>
          </p>


          <button
            type="submit"
            className="w-full bg-gradient-to-r from-amber-500 to-amber-700 
                       text-[#2D1B0E] font-bold py-3 rounded-lg shadow-lg 
                       hover:scale-105 transform transition-all 
                       border border-amber-600 hover:shadow-[0_0_20px_#D6A545]"
          >
            Login
          </button>

        </form>
      </div>
    </div>
  );
}

export default AdminLogin;
