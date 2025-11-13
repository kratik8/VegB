import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./BottomNav.css";

const BottomNavbar = () => {
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${isActive("/") ? "active" : ""}`}>
        <i className="ri-home-4-line"></i>
        Home
      </Link>

      <Link
        to="/products"
        className={`nav-item ${isActive("/products") ? "active" : ""}`}
      >
        <i className="ri-store-line"></i>
        Products
      </Link>

      <Link
        to="/cart"
        className={`nav-item ${isActive("/cart") ? "active" : ""}`}
      >
        <i className="ri-shopping-cart-2-line"></i>
        Cart
      </Link>

      {/* ✅ Only show ORDERS if user is logged in */}
      {user && (
        <Link
          to="/orders"
          className={`nav-item ${isActive("/orders") ? "active" : ""}`}
        >
          <i className="ri-file-list-3-line"></i>
          Orders
        </Link>
      )}

      {/* ✅ Always visible */}
      <Link
        to="/more"
        className={`nav-item ${isActive("/more") ? "active" : ""}`}
      >
        <i className="ri-user-line"></i>
        More
      </Link>
    </nav>
  );
};

export default BottomNavbar;
