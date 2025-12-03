// backend/routes/authRoutes.js
const express = require("express");
const router = express.Router();
const { signup, login, googleLogin } = require("../controllers/authController");

// POST /api/auth/signup
router.post("/auth/signup", signup);

// POST /api/auth/login
router.post("/auth/login", login);

// POST /api/auth/google-login
// Frontend should POST { token: "<google id token>" }
router.post("/auth/google-login", googleLogin);

module.exports = router;
