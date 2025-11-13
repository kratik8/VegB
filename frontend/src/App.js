// src/App.js
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import More from "./components/More";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Categories
import Vegetables from "./pages/categories/Vegetables";
import Dairy from "./pages/categories/Dairy";
import Groceries from "./pages/categories/Groceries";

// More section
import Profile from "./pages/more/Profile";
import Wishlist from "./pages/more/Wishlist";
import Offers from "./pages/more/Offers";
import Help from "./pages/more/Help";
import Settings from "./pages/more/Settings";
import Info from "./pages/more/Info";

// Admin imports
import AdminLayout from "./components/admin/layout/AdminLayout";
import RequireAdmin from "./components/admin/RequireAdmin";
import DashboardPage from "./pages/admin/DashboardPage";
import OrdersPage from "./pages/admin/OrdersPage";
import ProductsPage from "./pages/admin/ProductsPage";
import UsersPage from "./pages/admin/UsersPage";

import { AuthProvider } from "./context/AuthContext";
import "./App.css";

function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <AuthProvider>
      <div className="main-content">
        {/* ✅ Show Navbar only for customer */}
        {!isAdminRoute && <Navbar />}

        <Routes>
          {/* ---------- CUSTOMER ROUTES ---------- */}
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/more" element={<More />} />

          {/* Categories */}
          <Route path="/products/vegetables" element={<Vegetables />} />
          <Route path="/products/dairy" element={<Dairy />} />
          <Route path="/products/groceries" element={<Groceries />} />

          {/* More section */}
          <Route path="/more/profile" element={<Profile />} />
          <Route path="/more/wishlist" element={<Wishlist />} />
          <Route path="/more/offers" element={<Offers />} />
          <Route path="/more/help" element={<Help />} />
          <Route path="/more/settings" element={<Settings />} />
          <Route path="/more/info" element={<Info />} />

          {/* ---------- ADMIN ROUTES ---------- */}
          <Route
            path="/admin"
            element={
              <RequireAdmin>
                <AdminLayout />
              </RequireAdmin>
            }
          >
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="users" element={<UsersPage />} />
          </Route>
        </Routes>
      </div>

      {/* ✅ Show BottomNav only for customers */}
      {!isAdminRoute && <BottomNav />}
    </AuthProvider>
  );
}

export default App;
