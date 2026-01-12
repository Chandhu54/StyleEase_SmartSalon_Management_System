import React, { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "react-toastify";
import Navbar from "../../component/Navbar";

function Contactuspage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;
    if (!name || !email || !phone || !message) {
      toast.error("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/contact/send",
        formData
      );

      if (res.data.code === 200) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        toast.error("Something went wrong");
      }
    } catch (error) {
      toast.error("Unable to send message right now");
      console.error(error);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-[#FFF4E1] py-16 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center text-[#B77A3E] mb-12"
        >
          Get in Touch with StyleEase Salon
        </motion.h1>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* INFO */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-2xl shadow-xl"
          >
            <p>📞 +91 98765 43210</p>
            <p>📧 contact@styleeasesalon.com</p>
            <p>📍 Bengaluru</p>
          </motion.div>

          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="bg-white p-8 rounded-2xl shadow-xl space-y-4"
          >
            <input
              className="input"
              placeholder="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />

            <input
              className="input"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              className="input"
              placeholder="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <textarea
              className="input"
              placeholder="Message"
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
            />

            <button
              type="submit"
              className="w-full bg-[#B77A3E] text-white py-3 rounded-xl"
            >
              Send Message
            </button>
          </motion.form>
        </div>

        <style>
          {`
            .input {
              width: 100%;
              padding: 12px;
              border: 2px solid #B77A3E;
              border-radius: 10px;
              outline: none;
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default Contactuspage;
