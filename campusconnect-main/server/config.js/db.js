// server/config/db.js
const mongoose = require("mongoose");

async function connectDB() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI not set in .env");
  }

  // optional but reduces deprecation warnings
  mongoose.set("strictQuery", true);

  try {
    await mongoose.connect(uri, {
      // modern drivers usually don't need options, kept here for clarity
    });
    console.log("✅ MongoDB connected:", mongoose.connection.host);
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1); // stop the server if DB fails
  }
}

module.exports = connectDB;
