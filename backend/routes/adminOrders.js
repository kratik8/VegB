import express from "express";
import Order from "../models/Order.js";
import { isAuthenticated } from "../middleware/auth.js";
import { isAdmin } from "../middleware/adminAuth.js";

const router = express.Router();

// ✅ Fetch all orders (admin only)
router.get("/orders", isAuthenticated, isAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("customer", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (err) {
    console.error("Error fetching orders:", err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

// ✅ Update order status
router.put("/orders/:id", isAuthenticated, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order updated", order });
  } catch (err) {
    console.error("Error updating order:", err);
    res.status(500).json({ message: "Failed to update order" });
  }
});

export default router;
