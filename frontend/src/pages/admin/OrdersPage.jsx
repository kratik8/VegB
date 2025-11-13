// src/pages/admin/OrdersPage.jsx
import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import OrdersTable from "../../components/admin/orders/OrdersTable";
import "../../components/admin/orders/OrdersPage.css";

axios.defaults.withCredentials = true;

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/admin/orders");
      let data = res.data;

      if (filter === "pending") {
        data = data.filter((o) => o.status !== "Completed");
      } else if (filter === "completed") {
        data = data.filter((o) => o.status === "Completed");
      }

      setOrders(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load orders");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/admin/orders/${id}`, {
        status: newStatus,
      });
      toast.success("Order updated");
      fetchOrders();
    } catch (err) {
      toast.error("Update failed");
    }
  };

  if (loading) return <div className="orders-loading">Loading orders...</div>;

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h2>Manage Orders</h2>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Orders</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <OrdersTable orders={orders} onUpdate={updateStatus} />
    </div>
  );
};

export default OrdersPage;
