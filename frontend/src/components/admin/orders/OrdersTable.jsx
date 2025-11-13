// src/components/admin/orders/OrdersTable.jsx
import React from "react";
import "./OrdersPage.css";
import { FaCheckCircle, FaTruck } from "react-icons/fa";

const OrdersTable = ({ orders, onUpdate }) => {
  if (!orders || orders.length === 0) {
    return <p className="no-orders">No orders found.</p>;
  }

  return (
    <table className="orders-table">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Customer ID</th>
          <th>Items</th>
          <th>Total</th>
          <th>Payment</th>
          <th>Status</th>
          <th>Update</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order._id}>
            <td>{order._id.slice(-6).toUpperCase()}</td>
            <td>{order.customer}</td>
            <td>
              {order.items?.map((item, i) => (
                <div key={i}>
                  {item.name} × {item.quantity}
                </div>
              ))}
            </td>
            <td>₹{order.total}</td>
            <td>{order.paymentMethod}</td>
            <td>
              <span
                className={`status-badge ${
                  order.status === "Completed"
                    ? "completed"
                    : order.status === "Pending"
                    ? "pending"
                    : ""
                }`}
              >
                {order.status || "Pending"}
              </span>
            </td>
            <td>
              {order.status === "Completed" ? (
                <button className="btn-pending" disabled>
                  <FaTruck /> Delivered
                </button>
              ) : (
                <button
                  className="btn-complete"
                  onClick={() => onUpdate(order._id, "Completed")}
                >
                  <FaCheckCircle /> Mark Complete
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default OrdersTable;
