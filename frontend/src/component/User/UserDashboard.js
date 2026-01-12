import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiScissors,
  FiCalendar,
  FiClipboard,
  FiMessageSquare,
  FiUser,
  // FiLogIn,
} from "react-icons/fi";
import { FaSpa } from "react-icons/fa";

function UserDashboard() {
  return (
    <nav className="bg-amber-400 px-6 py-3 flex items-center shadow-md">
      {/* LEFT: BRAND ICON + NAME */}
      <div className="flex items-center gap-2 text-white text-xl font-bold">
        <FaSpa className="text-2xl" />
        StyleEase Salon
      </div>

      {/* CENTER: NAV ITEMS */}
      <div className="flex items-center gap-6 mx-auto text-white font-medium">
        <NavLink to="/user/home" className="flex items-center gap-1 hover:text-gray-800">
          <FiHome /> Home
        </NavLink>

        <NavLink
          to="/user/services/Haircut"
          className="flex items-center gap-1 hover:text-gray-800"
        >
          <FiScissors /> Services
        </NavLink>

        {/* <NavLink
          to="/user/book-appointment"
          className="flex items-center gap-1 hover:text-gray-800"
        >
          <FiCalendar /> Book Appointment
        </NavLink> */}

        <NavLink
          to="/user/bookings"
          className="flex items-center gap-1 hover:text-gray-800"
        >
          <FiClipboard /> My Appointments
        </NavLink>

        <NavLink
          to="/user/feedback"
          className="flex items-center gap-1 hover:text-gray-800"
        >
          <FiMessageSquare /> Feedback
        </NavLink>

        <NavLink
          to="/user/profile"
          className="flex items-center gap-1 hover:text-gray-800"
        >
          <FiUser /> Profile
        </NavLink>
      </div>
    </nav>
  );
}

export default UserDashboard;
