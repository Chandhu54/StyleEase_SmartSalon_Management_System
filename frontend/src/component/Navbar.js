import React, { useEffect, useState } from "react";
import { GiHairStrands } from "react-icons/gi";
import { FiHome, FiBook, FiPhone, FiLogOut } from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import Login from "./Login/Login";

function Navbar() {
  const [showModal, setShowModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsAuthenticated(!!localStorage.getItem("salonLoginData"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("salonLoginData");
    setIsAuthenticated(false);
    navigate("/");
  };

  const handleLoginSuccess = () => {
    localStorage.setItem("salonLoginData", "true");
    setIsAuthenticated(true);
    setShowModal(false);
  };

  return (
    <>
      <nav className="salon-navbar">
        {/* LEFT LOGO */}
        <div className="nav-left">
          <GiHairStrands size={30} />
          <span>StyleEase Salon</span>
        </div>

        {/* CENTER LINKS */}
        <div className="nav-center">
          <NavLink to="/" className="nav-link">
            <FiHome /> Home
          </NavLink>
          {/* <NavLink to="/services" className="nav-link">
            <FiBook /> Services
          </NavLink> */}
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
          <NavLink to="/contact" className="nav-link">
            <FiPhone /> Contact
          </NavLink>
        </div>

        {/* RIGHT LOGIN */}
        <div className="nav-right">
          {isAuthenticated ? (
            <button onClick={handleLogout} className="login-btn">
              <FiLogOut /> Logout
            </button>
          ) : (
            <button onClick={() => setShowModal(true)} className="login-btn">
              Login
            </button>
          )}
        </div>
      </nav>

      {/* LOGIN MODAL */}
      {showModal && (
        <Login
          onClose={() => setShowModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </>
  );
}

export default Navbar;
