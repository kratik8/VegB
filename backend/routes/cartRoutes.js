// routes/cartRoutes.js
import express from "express";
import Cart from "../models/Cart.js";
import { isAuthenticated } from "../middleware/auth.js"; // to ensure user is logged in

const router = express.Router();

// ✅ Add item to cart
router.post("/add", isAuthenticated, async (req, res) => {
  const { name, price, quantity, image } = req.body;
  const userId = req.session.user._id; // assuming session contains user info

  try {
    let cart = await Cart.findOne({ userId });

    if (!cart) {
      cart = new Cart({ userId, items: [] });
    }

    // Check if item already exists
    const existingItem = cart.items.find((item) => item.name === name);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.items.push({ name, price, quantity, image });
    }

    await cart.save();
    res.json({ success: true, message: "Item added to cart", cart });
  } catch (err) {
    console.error("Error adding to cart:", err);
    res.status(500).json({ success: false, message: "Error adding to cart" });
  }
});

// ✅ Get user’s cart
router.get("/", isAuthenticated, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.session.user._id });
    res.json(cart || { items: [] });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error fetching cart" });
  }
});

// ✅ Update quantity
router.put("/update", isAuthenticated, async (req, res) => {
  const { name, quantity } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.session.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    const item = cart.items.find((i) => i.name === name);
    if (item) item.quantity = quantity;

    await cart.save();
    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Error updating cart" });
  }
});

// ✅ Remove item
router.delete("/remove", isAuthenticated, async (req, res) => {
  const { name } = req.body;

  try {
    const cart = await Cart.findOne({ userId: req.session.user._id });
    if (!cart) return res.status(404).json({ message: "Cart not found" });

    cart.items = cart.items.filter((i) => i.name !== name);
    await cart.save();

    res.json({ success: true, cart });
  } catch (err) {
    res.status(500).json({ message: "Error removing item" });
  }
});

// ✅ Clear cart
router.delete("/clear", isAuthenticated, async (req, res) => {
  try {
    await Cart.findOneAndDelete({ userId: req.session.user._id });
    res.json({ success: true, message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ message: "Error clearing cart" });
  }
});

export default router;

