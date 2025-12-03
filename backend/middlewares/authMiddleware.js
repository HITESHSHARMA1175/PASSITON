// backend/middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ========================= PROTECT USER ROUTES =========================
const protect = async (req, res, next) => {
  try {
    let token;

    // 1) Check Authorization header (supports "Bearer" or "bearer")
    const authHeader = req.headers.authorization;
    if (authHeader && typeof authHeader === "string") {
      const parts = authHeader.split(" ");
      if (parts.length === 2 && /^Bearer$/i.test(parts[0])) {
        token = parts[1];
      }
    }

    // 2) Fallback: check cookie named "token" (optional; requires cookie-parser)
    if (!token && req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded || !decoded.id) {
      console.log("JWT ERROR: missing decoded id or invalid token");
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user; // attach logged-in user
    return next();
  } catch (err) {
    // jwt.verify throws various errors (TokenExpiredError, JsonWebTokenError, etc.)
    console.log("JWT ERROR:", err && err.message ? err.message : err);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

// ========================= ADMIN ONLY ACCESS =========================
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === "admin") return next();
  return res.status(403).json({ success: false, message: "Admin Access Required" });
};

module.exports = { protect, isAdmin };
