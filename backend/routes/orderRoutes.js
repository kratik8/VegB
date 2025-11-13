import express from "express";
import Order from "../models/Order.js";
import { isAuthenticated } from "../middleware/auth.js";

const router = express.Router();

// 🧾 Place new order
router.post("/checkout", isAuthenticated, async (req, res) => {
  try {
    const { paymentMethod, cartItems } = req.body;
    const userId = req.session.user._id;

    if (!cartItems || cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = new Order({
      customer: userId,
      items: cartItems,
      paymentMethod,
      total: cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      status: "Pending",
    });

    await order.save();

    res.status(201).json({ message: "Order placed successfully", order });
  } catch (err) {
    console.error("Checkout error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// 🧾 Get logged-in user's orders
router.get("/my-orders", isAuthenticated, async (req, res) => {
  try {
    const userId = req.session.user._id;
    const orders = await Order.find({ customer: userId }).sort({
      createdAt: -1,
    });

    res.status(200).json(orders);
  } catch (err) {
    console.error("Error fetching user orders:", err);
    res.status(500).json({ message: "Failed to fetch user orders" });
  }
});

export default router;
