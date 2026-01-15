// import { useState } from "react";
// import { Link } from "react-router-dom";
// import "./navbar.css";
// import slogo from "../../assets/images/logo/slogo.png";

// export default function Navbar() {
//   const [menuOpen, setMenuOpen] = useState(false); // ✅ ADD

//   return (
//     <nav className="navbar">
//       <div className="logo">
//         <Link to="/">
//           <img src={slogo} alt="Company Logo" />
//         </Link>
//       </div>

//       {/* CENTER */}
//       <div className="nav-center">
//         <h1>POSITIVE ENTERPRISES</h1>
//       </div>

//       {/* ✅ HAMBURGER ADD */}
//       <div
//         className={`hamburger ${menuOpen ? "active" : ""}`}
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>

//       {/* ✅ class toggle */}
//       <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
//         <li onClick={() => setMenuOpen(false)}>
//           <Link to="/">Home</Link>
//         </li>
//         <li onClick={() => setMenuOpen(false)}>
//           <Link to="/about">About</Link>
//         </li>
//         <li onClick={() => setMenuOpen(false)}>
//           <Link to="/products">Products</Link>
//         </li>
//         <li onClick={() => setMenuOpen(false)}>
//           <Link to="/contact">Contact</Link>
//         </li>
//       </ul>
//     </nav>
//   );
// }

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./navbar.css";
import slogo from "../../assets/images/logo/slogo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [categories, setCategories] = useState([]);

  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const domainName = import.meta.env.VITE_DOMAIN_NAME;

  /* ================= FETCH CATEGORIES ================= */
  useEffect(() => {
    axios
      .get(`${API_BASE}/categories`, {
        params: { domainName },
      })
      .then((res) => {
        setCategories(res.data?.data || []);
      })
      .catch((err) => console.error("Navbar category error:", err));
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setProductOpen(false);
  };

  return (

    <nav className="navbar">

      
      {/* LOGO */}
      <div className="logo">
        <Link to="/" onClick={closeMenu}>
          <img src={slogo} alt="Company Logo" />
        </Link>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <h1>POSITIVE ENTERPRISES</h1>
      </div>

      {/* HAMBURGER */}
      <div
        className={`hamburger ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* LINKS */}
      <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
        <li onClick={closeMenu}>
          <Link to="/">Home</Link>
        </li>

        <li onClick={closeMenu}>
          <Link to="/about">About</Link>
        </li>

        {/* ✅ PRODUCTS DROPDOWN */}
        <li
          className="dropdown"
          onMouseEnter={() => window.innerWidth > 1024 && setProductOpen(true)}
          onMouseLeave={() => window.innerWidth > 1024 && setProductOpen(false)}
        >
          <span
            className="dropdown-trigger"
            onClick={() =>
              window.innerWidth <= 1024 &&
              setProductOpen((prev) => !prev)
            }
          >
            Products
          </span>

          <ul className={`dropdown-menu ${productOpen ? "open" : ""}`}>
            {categories.map((cat) => {
              const slug =
                cat.slug ||
                cat.name?.toLowerCase().replace(/\s+/g, "-");

              return (
                <li key={cat._id} onClick={closeMenu}>
                  <Link to={`/products/${slug}`}>{cat.name}</Link>
                </li>
              );
            })}
          </ul>
        </li>

        <li onClick={closeMenu}>
          <Link to="/contact">Contact</Link>
        </li>
      </ul>
    </nav>
  );
}
