import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import "./Admin.css";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div className="admin-wrapper">
      <Sidebar />

      <div className="admin-right">
        <Header />
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
