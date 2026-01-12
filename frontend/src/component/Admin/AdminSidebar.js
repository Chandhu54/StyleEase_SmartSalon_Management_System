import React, { useState } from "react";
import {
  FiGrid,
  FiClipboard,
  FiMessageSquare,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiBell,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
// import { GiScissors } from "react-icons/gi";
import { GiScissors } from "react-icons/gi";

import { motion, AnimatePresence } from "framer-motion";
import { FaMessage } from "react-icons/fa6";

function AdminSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const handleLogout = () => {
    localStorage.removeItem("adminToken"); 
    localStorage.removeItem("adminData"); 
    window.location.href = "/admin/login"; 
  };


  const adminLinks = [
    { name: "Analysis", to: "/admin/analysis", icon: <FiGrid /> },
    { name: "Appointments", to: "/admin/appointments", icon: <FiClipboard /> },
    { name: "Feedback", to: "/admin/feedback", icon: <FiMessageSquare /> },
    { name: "Notification", to: "/admin/notification", icon: <FiBell /> },
    { name: "complaint", to: "/admin/complaint", icon: <FaMessage /> },
    { name: "Profile", to: "/admin/profile", icon: <FiUser /> },
  ];

  return (
    <nav className="bg-[#6d9f10] border-b-8 border-amber-300 shadow-lg sticky top-0 z-50 font-vibes">
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4">
        <div className="h-[6px] bg-gradient-to-r from-transparent via-amber-200/50 to-transparent"></div>
      </div>

      {/* NAVBAR */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 group">
            <GiScissors
              className="text-amber-400 group-hover:rotate-12"
              size={40}
            />
            <NavLink
              to="/admin/analysis"
              className="text-2xl sm:text-3xl bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600 
              bg-clip-text text-transparent font-bold tracking-wide"
            >
              Admin Panel
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-amber-100 text-2xl"
            >
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-4">
            {adminLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                className={({ isActive }) =>
                  `px-4 py-2 flex items-center space-x-2 rounded-3xl border-2 ${
                    isActive
                      ? "bg-amber-400 border-amber-200/50"
                      : "border-transparent hover:border-amber-400/50"
                  }`
                }
              >
                <span className="text-amber-500">{link.icon}</span>
                <span className="text-amber-100">{link.name}</span>
              </NavLink>
            ))}

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="px-4 py-2 flex items-center space-x-2 rounded-3xl border-2 border-transparent hover:border-red-500 text-red-200"
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden bg-[#5A2A09] px-6 py-4 space-y-3"
          >
            {adminLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.to}
                onClick={() => setIsOpen(false)}
                className="block text-amber-100 py-2 border-b border-amber-700/40 flex items-center space-x-2"
              >
                <span>{link.icon}</span>
                <span>{link.name}</span>
              </NavLink>
            ))}

            <button className="flex items-center gap-2 text-red-300 py-2">
              <FiLogOut />
              Logout
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default AdminSidebar;
