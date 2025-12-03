// =================== ENV & CORE ===================
const path = require("path");
const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const connectToDB = require("./db/db");       // 🔥 MongoDB enabled
const { readdirSync } = require("fs");
const session = require("express-session");
const authRoutes = require("./routes/authRoutes");

// const passport = require("passport");
// require("./passport"); // Google Login disabled

dotenv.config();

const PORT = process.env.PORT || 4000;
const app = express();


// =================== CONNECT DATABASE ===================
connectToDB();  // 🔥 This actually connects to MongoDB


// =================== MIDDLEWARE ===================
app.use(express.json());
// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      const allowedOrigins = [
        process.env.CLIENT_URL,
        process.env.CLIENT_URL_IP,
      ].filter(Boolean);

      if (
        allowedOrigins.includes(origin) ||
        allowedOrigins.some((allowed) => origin.startsWith(allowed))
      ) {
        return callback(null, true);
      }

      return callback(new Error("❌ Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET || "temporary-secret",
    resave: false,
    saveUninitialized: true,
  })
);

// app.use(passport.initialize());
// app.use(passport.session());


// =================== HEALTH CHECK ===================
app.get("/health", (req, res) => {
  res.send("🚀 PASSITON Backend Active & MongoDB Connected");
});


// =================== AUTO-LOAD ROUTES ===================
readdirSync("./routes").forEach((route) => {          // auto pickup all routes
  if (route === "paymentRoutes.js" || route === "authRoutes.js") {
    console.log(`⚠ Skipping ${route} (OAuth/Payments disabled)`);
    return;
  }

  console.log(`📌 Loading route: ${route}`);
  app.use("/api", require(`./routes/${route}`));
});
app.use("/api", authRoutes);


// =================== START SERVER ===================
app.listen(PORT, () => {
  console.log("\n=========================================");
  console.log("🟢 PASSITON BACKEND RUNNING SAFELY");
  console.log(`🌍 http://localhost:${PORT}`);
  console.log("📌 MongoDB:      🔗 Connecting... Watch above ⬆");
  console.log("=========================================\n");
});
