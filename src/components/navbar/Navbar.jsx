import { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import slogo from "../../assets/images/logo/slogo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false); // ✅ ADD

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <img src={slogo} alt="Company Logo" />
        </Link>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <h1>POSITIVE ENTERPRISES</h1>
      </div>

      {/* ✅ HAMBURGER ADD */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* ✅ class toggle */}
      <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
        <li onClick={() => setMenuOpen(false)}>
          <Link to="/">Home</Link>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <Link to="/about">About</Link>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <Link to="/products">Products</Link>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
