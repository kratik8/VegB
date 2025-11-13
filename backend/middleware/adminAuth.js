// middleware/adminAuth.js

export const isAdmin = (req, res, next) => {
  try {
    // Check if session exists and user role is admin
    if (req.session && req.session.user && req.session.user.role === "admin") {
      return next();
    } else {
      return res.status(403).json({ message: "Access denied. Admins only." });
    }
  } catch (err) {
    console.error("Admin check error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
