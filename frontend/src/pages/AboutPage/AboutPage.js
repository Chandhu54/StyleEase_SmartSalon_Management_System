import React from "react";
// import React, { useEffect, useState } from "react";
import Navbar from "../../component/Navbar";
import { motion } from "framer-motion";
import SalonAbout from "../../Images/AboutStyleSalon.jpg";

function AboutPage() {
  return (
    <div>
      <Navbar />

      <div className="min-h-screen bg-[#FFF4E1] py-16 px-6">
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-center text-[#B77A3E] mb-12"
        >
          About StyleEase Salon
        </motion.h1>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* LEFT TEXT */}
          <motion.div
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-semibold text-[#B77A3E] mb-4">
              Fresh • Stylish • Professional
            </h2>
            <h3 className="text-2xl font-bold text-[#D4A373] mb-4">
              “Beauty begins with self-care”
            </h3>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              At StyleEase Salon, we believe every visit is not just a service —
              it’s an experience. Our stylists provide personalized hair,
              skincare, and grooming services to make you look and feel your
              best.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Our mission is to provide professional, hygienic, and stylish
              salon services for all our clients. We focus on customer
              satisfaction and exceptional quality.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              Whether you want a haircut, a new hairstyle, skincare treatment,
              or a relaxing grooming session, StyleEase Salon is here to pamper
              you.
            </p>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex justify-center"
          >
            <motion.img
              src={SalonAbout}
              alt="About Salon"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="w-[85%] rounded-3xl shadow-2xl border-4 border-[#B77A3E]"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
