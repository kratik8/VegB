import React from "react";
import "./More.css";
import {
  FaUser,
  FaClipboardList,
  FaHeart,
  FaGift,
  FaQuestionCircle,
  FaCog,
  FaFileAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const More = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {}; 

  const options = [
    // ✅ Admin card
    ...(user?.admin
      ? [
          {
            title: "Admin Panel",
            icon: <FaCog />,
            description: "Manage products, orders & users",
            route: "/admin",
          },
        ]
      : []),
    {
      title: "Profile & Account",
      icon: <FaUser />,
      description: "Edit profile, manage addresses, change password",
      route: "/more/profile",
    },
    {
      title: "Orders & History",
      icon: <FaClipboardList />,
      description: "View past orders & track current orders",
      route: "/more/orders",
    },
    {
      title: "Favorites / Wishlist",
      icon: <FaHeart />,
      description: "Your saved items",
      route: "/more/wishlist",
    },
    {
      title: "Offers & Rewards",
      icon: <FaGift />,
      description: "Coupons, cashback & points",
      route: "/more/offers",
      badge: "NEW",
    },
    {
      title: "Help & Support",
      icon: <FaQuestionCircle />,
      description: "FAQs, contact support",
      route: "/more/help",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      description: "Notifications, payment methods",
      route: "/more/settings",
    },
    {
      title: "Legal & Info",
      icon: <FaFileAlt />,
      description: "Terms, Privacy Policy",
      route: "/more/info",
    },
  ];

  return (
    <div className="more-page">
      <h1>More Options ⚙️</h1>
      <div className="more-grid">
        {options.map((option, index) => (
          <div
            className="more-card"
            key={index}
            onClick={() => navigate(option.route)}
          >
            {option.badge && <span className="badge">{option.badge}</span>}
            <div className="more-content">
              <div className="more-icon">{option.icon}</div>
              <div className="more-text">
                <h3>{option.title}</h3>
                <p>{option.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default More;
