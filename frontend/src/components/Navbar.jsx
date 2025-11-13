import React, { useContext, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">

        {/* ✅ LOGO */}
        <div className="logo">
          <Link to="/">VegBasket</Link>
        </div>

        {/* ✅ NAV LINKS */}
        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link></li>
          <li><Link to="/cart" onClick={() => setMenuOpen(false)}>Cart</Link></li>
          <li><Link to="/more" onClick={() => setMenuOpen(false)}>More</Link></li>

          {/* ✅ NOT LOGGED IN */}
          {!user && (
            <>
              <li>
                <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              </li>
              <li>
                <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
              </li>
            </>
          )}

          {/* ✅ LOGGED IN */}
          {user && (
            <li className="dropdown">
              <span className="username" onClick={() => setDropdownOpen(true)}>
                {user.name} ▼
              </span>

              <ul className={`dropdown-menu ${dropdownOpen ? "open" : ""}`}>
                <li className="close-btn" onClick={() => setDropdownOpen(false)}>✖</li>

                <li>
                  <Link to="/orders" onClick={() => setDropdownOpen(false)}>
                    View Orders
                  </Link>
                </li>

                <li onClick={handleLogout}>Logout</li>
              </ul>
            </li>
          )}
        </ul>

        {/* ✅ HAMBURGER ICON */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
