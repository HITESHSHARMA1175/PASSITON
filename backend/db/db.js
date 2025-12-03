// backend/db/db.js
const mongoose = require("mongoose");

async function connectToDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`💚 MongoDB Connected → ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ Database connection failed:", err.message);
    process.exit(1);
  }
}

module.exports = connectToDB;
