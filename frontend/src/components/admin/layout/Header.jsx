import React, { useState } from "react";
import { FaUserCircle, FaSearch, FaHome, FaSignOutAlt } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="admin-header">

      {/* ✅ LEFT - TITLE */}
      <div className="admin-left">
        <h3 className="admin-title">Admin Dashboard</h3>
      </div>

      {/* ✅ CENTER - SEARCH */}
      <div className="admin-search">
        <FaSearch className="search-icon" />
        <input placeholder="Search anything..." />
      </div>

      {/* ✅ RIGHT SIDE */}
      <div className="admin-right-controls">

  

        {/* ✅ USER DROPDOWN */}
        <div className="user-dropdown-container">
          <div
            className="user-display"
            onClick={() => setOpenMenu(!openMenu)}
          >
            <FaUserCircle className="user-icon" />
            <span>{user?.name || "Admin"}</span>
          </div>

          {openMenu && (
            <div className="user-dropdown">
              <div className="dropdown-item" onClick={() => (window.location.href = "/")}>
                <FaHome /> <span>Home</span>
              </div>

              <div className="dropdown-item logout" onClick={handleLogout}>
                <FaSignOutAlt /> <span>Logout</span>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Header;
