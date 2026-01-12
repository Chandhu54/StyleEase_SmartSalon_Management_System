import React, { useState } from "react";
import {
  FiGrid,
  FiPlusCircle,
  FiList,
  FiMessageSquare,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiScissors,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function OwnerDashbord() {
  const [isOpen, setIsOpen] = useState(false);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem("ownerToken"); // remove JWT token
    localStorage.removeItem("ownerId"); // remove owner ID
    window.location.href = "/owner/login"; // redirect to login page
  };

  // Salon-specific navigation links
  // const navLinks = [
  //   { name: "Dashboard", to: "/owner/dashboard", icon: <FiGrid /> },
  //   { name: "Add Service", to: "/owner/add-service", icon: <FiPlusCircle /> },
  //   { name: "View Services", to: "/owner/view-services", icon: <FiList /> },
  //   {
  //     name: "Appointments",
  //     to: "/owner/appointments",
  //     icon: <FiMessageSquare />,
  //   },
  //   { name: "Feedback", to: "/owner/feedback", icon: <FiMessageSquare /> },
  //   { name: "Profile", to: "/owner/profile", icon: <FiUser /> },
  // ];
  const navLinks = [
    { name: "Dashboard", to: "/owner/dashboardAnalysis", icon: <FiGrid /> },
    { name: "Add Service", to: "/owner/add", icon: <FiPlusCircle /> },
    { name: "View Services", to: "/owner/view", icon: <FiList /> },
    { name: "Appointments", to: "/owner/orders", icon: <FiMessageSquare /> },
    { name: "Feedback", to: "/owner/feedback", icon: <FiMessageSquare /> },
    { name: "Profile", to: "/owner/profile", icon: <FiUser /> },
  ];

  return (
    <div>
      {/* NAVBAR */}
      <nav className="bg-purple-600 border-b-8 border-purple-400 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.3)] sticky top-0 z-50 font-vibes">
        {/* Top Decorative Line */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-full max-w-7xl px-4">
          <div className="h-[6px] bg-gradient-to-r from-transparent via-purple-300/50 to-transparent shadow-[0_0_20px_rgba(168,85,247,0.3)]"></div>
        </div>

        {/* NAVBAR CONTENT */}
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* LOGO */}
            <div className="flex items-center space-x-3 group">
              <FiScissors
                className="text-purple-300 transition-transform duration-300 group-hover:rotate-12 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
                size={40}
              />
              <NavLink
                to="/"
                className="text-2xl sm:text-3xl bg-gradient-to-r from-purple-300 via-purple-500 to-purple-600 bg-clip-text text-transparent font-bold tracking-wide drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]"
              >
                StyleEase Salon
              </NavLink>
            </div>

            {/* MOBILE MENU BUTTON */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-purple-100 text-2xl focus:outline-none"
              >
                {isOpen ? <FiX /> : <FiMenu />}
              </button>
            </div>

            {/* DESKTOP MENU */}
            <div className="hidden lg:flex items-center space-x-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.to}
                  className={({ isActive }) =>
                    `px-4 py-2 flex items-center space-x-2 rounded-3xl border-2 transition text-base ${
                      isActive
                        ? "bg-purple-400 border-purple-200/50"
                        : "border-transparent hover:border-purple-300/50"
                    }`
                  }
                >
                  <span className="text-purple-500">{link.icon}</span>
                  <span className="text-purple-100">{link.name}</span>
                </NavLink>
              ))}

              {/* LOGOUT BUTTON */}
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

        {/* MOBILE DROPDOWN MENU */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-purple-700 px-6 py-4 space-y-3 border-t border-purple-800/40"
            >
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.to}
                  onClick={() => setIsOpen(false)}
                  className="block text-purple-100 hover:text-purple-300 py-2 border-b border-purple-800/40 flex items-center space-x-2"
                >
                  <span>{link.icon}</span>
                  <span>{link.name}</span>
                </NavLink>
              ))}

              {/* MOBILE LOGOUT */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 text-red-300 py-2"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}

export default OwnerDashbord;
