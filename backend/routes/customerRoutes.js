// routes/customerRoutes.js
import express from "express";
import bcrypt from "bcryptjs";
import Customer from "../models/Customer.js";

const router = express.Router();

// ✅ REGISTER
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;

    // Check existing user
    const existing = await Customer.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const newCustomer = new Customer({
      name,
      email,
      password: hashedPassword,
      address,
      phone,
    });

    await newCustomer.save();

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    console.error("Register Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Customer.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    // Save session
    req.session.user = {
      _id: user._id,
      name: user.name,
      email: user.email,
      admin: user.admin,
    };
    await req.session.save();

    res.status(200).json({
      message: "Login successful",
      user: req.session.user,
    });
  } catch (err) {
    console.error("Login Error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ CHECK SESSION
router.get("/me", (req, res) => {
  if (!req.session.user)
    return res.status(401).json({ message: "Not logged in" });

  res.json({ user: req.session.user });
});

export default router;
