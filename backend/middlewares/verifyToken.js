// backend/middlewares/verifyToken.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

async function verifyToken(req, res, next) {
  try {
    let token;
    const authHeader = req.headers.authorization;

    // Accept "Bearer <token>" or "bearer <token>"
    if (authHeader && typeof authHeader === "string") {
      const parts = authHeader.split(" ");
      if (parts.length === 2 && /^Bearer$/i.test(parts[0])) {
        token = parts[1];
      }
    }

    // Optional: fallback to cookie named "token" (if using cookie-parser)
    if (!token && req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    if (!token) {
      return res.status(401).json({ success: false, message: "No token provided" });
    }

    // our login token is jwt.sign({ id, role }, JWT_SECRET)
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (!decoded || !decoded.id) {
      console.error("verifyToken error: invalid decoded token", decoded);
      return res.status(401).json({ success: false, message: "Invalid or expired token" });
    }

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found" });
    }

    req.user = user; // logged-in user now available in controllers
    return next();
  } catch (err) {
    console.error("verifyToken error:", err && err.message ? err.message : err);
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}

module.exports = verifyToken;
