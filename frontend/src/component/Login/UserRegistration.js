import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function UserRegistration() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    firstname: "",
    lastname: "",
    email: "",
    contact: "",
    address: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/api/user/userregister",
        form, // ✅ JSON (NOT FormData)
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      toast.success(response.data.message || "Registration successful");

      setForm({
        username: "",
        password: "",
        firstname: "",
        lastname: "",
        email: "",
        contact: "",
        address: "",
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-amber-100 flex items-center justify-center px-6 py-12">
      <ToastContainer position="top-center" autoClose={2000} />

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        className="max-w-4xl w-full bg-white shadow-2xl rounded-3xl p-10 border-4 border-pink-400/30"
      >
        <motion.h1
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center text-pink-600 mb-8"
        >
          User Registration
        </motion.h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <input
              className="input"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              required
            />

            <input
              className="input"
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              className="input"
              name="firstname"
              placeholder="First Name"
              value={form.firstname}
              onChange={handleChange}
              required
            />
            <input
              className="input"
              name="lastname"
              placeholder="Last Name"
              value={form.lastname}
              onChange={handleChange}
              required
            />
          </div>

          <input
            className="input w-full"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            className="input w-full"
            name="contact"
            placeholder="Contact Number"
            value={form.contact}
            onChange={handleChange}
            required
          />

          <textarea
            className="input w-full"
            name="address"
            placeholder="Full Address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <motion.button
            whileHover={{ scale: 1.07 }}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-3 rounded-xl text-lg"
          >
            Register
          </motion.button>

          <p className="text-center mt-4 text-gray-700">
            Already have an account?{" "}
            <Link
              to="/user/login"
              className="text-pink-600 font-semibold hover:underline"
            >
              Login Here
            </Link>
          </p>
        </form>
      </motion.div>

      <style>
        {`
          .input {
            padding: 12px;
            border: 2px solid #f472b6;
            background: #fff1f7;
            border-radius: 10px;
            outline: none;
            transition: 0.3s;
          }
          .input:focus {
            border-color: #db2777;
            box-shadow: 0 0 8px #f472b6;
          }
        `}
      </style>
    </div>
  );
}

export default UserRegistration;
