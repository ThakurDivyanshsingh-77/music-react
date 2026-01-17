 import React from "react";
import { Link } from "react-router-dom";
import "../styles/nav.css";

const Navbar = () => {
  return (
    <div className="dropdown-navbar">
      <div className="nav-container">
        <div className="logo">ᵥᵢbₑₛₚₐcₑ</div>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/songs">Songs</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/feedback">Feedback</Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
