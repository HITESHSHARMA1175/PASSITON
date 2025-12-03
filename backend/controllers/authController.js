// backend/controllers/authController.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { OAuth2Client } = require("google-auth-library");

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// Create Google OAuth2 client (ensure GOOGLE_CLIENT_ID is set in env)
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// ------------------ SIGNUP ------------------
exports.signup = async (req, res) => {
  try {
    const {
      firstname,
      lastname,
      email,
      phone,
      university,
      course,
      yearOfGrad,
      password,
    } = req.body;

    if (
      !firstname ||
      !lastname ||
      !email ||
      !phone ||
      !course ||
      !yearOfGrad ||
      !password
    ) {
      return res
        .status(400)
        .json({ success: false, message: "All required fields must be filled" });
    }

    // allow only IMSEC student format: aYYYYbranchNNNN@imsec.ac.in
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid IMSEC email format. Expected: aYYYYbranchNNNN@imsec.ac.in (Example: a2023cse9360@imsec.ac.in)",
      });
    }

    // check existing user
    const existing = await User.findOne({
      $or: [{ email }, { phone }],
    });

    if (existing) {
      return res
        .status(400)
        .json({ success: false, message: "User with this email/phone already exists" });
    }

    const user = await User.create({
      fullname: { firstname, lastname },
      email,
      phone,
      university: university || "IMSEC",
      course,
      yearOfGrad,
      password,
    });

    const token = generateToken(user._id, user.role);

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: `${user.fullname.firstname} ${user.fullname.lastname}`,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Signup Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error during signup" });
  }
};

// ------------------ LOGIN ------------------
exports.login = async (req, res) => {
  try {
    const { emailOrPhone, password } = req.body;

    if (!emailOrPhone || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email/phone and password are required" });
    }

    const user = await User.findOne({
      $or: [{ email: emailOrPhone }, { phone: emailOrPhone }],
    });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    const token = generateToken(user._id, user.role);

    return res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: `${user.fullname.firstname} ${user.fullname.lastname}`,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login Error:", err);
    return res
      .status(500)
      .json({ success: false, message: "Server error during login" });
  }
};

/*
  ------------------ GOOGLE LOGIN ------------------
  Expects body: { token: "<google id token (credential)>" }

  Flow:
  - verify id token with Google
  - ensure email is verified and matches IMSEC pattern
  - find or create the user
  - return JWT and user object
*/
// TEMPORARY: verbose googleLogin with extra logs for debugging
exports.googleLogin = async (req, res) => {
  try {
    console.log(">>> Google login endpoint hit — body:", req.body);

    const { token } = req.body;
    if (!token) {
      console.log(">>> googleLogin: missing token in body");
      return res.status(400).json({ success: false, message: "Google token is required" });
    }

    // Verify ID token
    let ticket;
    try {
      ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID,
      });
    } catch (verifyErr) {
      console.error(">>> googleLogin verifyIdToken error:", verifyErr && verifyErr.message ? verifyErr.message : verifyErr);
      // Return useful status so frontend can show message
      return res.status(400).json({ success: false, message: "Google token verification failed: " + (verifyErr.message || verifyErr) });
    }

    const payload = ticket.getPayload();
    if (!payload) {
      console.log(">>> googleLogin: no payload from ticket");
      return res.status(400).json({ success: false, message: "Invalid Google token" });
    }

    console.log(">>> googleLogin payload:", {
      email: payload.email,
      email_verified: payload.email_verified,
      given_name: payload.given_name,
      family_name: payload.family_name,
    });

    const { email, email_verified, given_name, family_name } = payload;

    // ensure email is verified by Google
    if (!email_verified) {
      return res
        .status(400)
        .json({ success: false, message: "Please use a verified Google account" });
    }

    // enforce the IMSEC email pattern (same as signup)
    const emailPattern = /^a(202[0-9])[a-z]{2,4}[0-9]{4}@imsec\.ac\.in$/;
    if (!emailPattern.test(email)) {
      console.log(">>> googleLogin: email does not match IMSEC pattern:", email);
      return res.status(400).json({
        success: false,
        message:
          "Google account email doesn't match IMSEC format. Use your IMSEC email (aYYYYbranchNNNN@imsec.ac.in).",
      });
    }

    // find existing user by email
    let user = await User.findOne({ email });

    // If user doesn't exist, create a new user
    if (!user) {
      // create a random password so model validators pass (hash it)
      const randomPassword = Math.random().toString(36).slice(-12);
      const hashed = await bcrypt.hash(randomPassword, 10);

      user = await User.create({
        fullname: { firstname: given_name || "Student", lastname: family_name || "" },
        email,
        phone: "", // no phone from Google — frontend can prompt to add later
        university: "IMSEC",
        course: "", // optional: user should fill later
        yearOfGrad: "", // optional
        password: hashed,
      });

      console.log(">>> googleLogin: created new user id=", user._id.toString());
    } else {
      console.log(">>> googleLogin: found existing user id=", user._id.toString());
    }

    const jwtToken = generateToken(user._id, user.role);

    console.log(">>> googleLogin: issuing jwt for user:", user._id.toString());
    return res.json({
      success: true,
      token: jwtToken,
      user: {
        id: user._id,
        name: `${user.fullname.firstname} ${user.fullname.lastname}`,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Google Login Error (catch):", err && err.message ? err.message : err);
    if (err && err.message && err.message.includes("wrong number of segments")) {
      return res.status(400).json({ success: false, message: "Invalid Google token format" });
    }
    return res
      .status(500)
      .json({ success: false, message: "Server error during Google login" });
  }
};

