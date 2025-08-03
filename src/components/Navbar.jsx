import React from "react";

const Navbar = ({ onNavigate, currentPage }) => (
  <nav className="navbar">
    <div className="navbar-logo">Healthcare App</div>
    <ul className="navbar-links">
      <li className={currentPage === "home" ? "active" : ""} onClick={() => onNavigate("home")}>Home</li>
      <li className={currentPage === "booked" ? "active" : ""} onClick={() => onNavigate("booked")}>Booked</li>
      <li className={currentPage === "about" ? "active" : ""} onClick={() => onNavigate("about")}>About</li>
      <li className={currentPage === "contact" ? "active" : ""} onClick={() => onNavigate("contact")}>Contact</li>
    </ul>
  </nav>
);

export default Navbar;
