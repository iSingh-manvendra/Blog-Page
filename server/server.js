
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Load environment variables FIRST
require("dotenv").config();

// Import Cloudinary and routes
const cloudinary = require("./config/cloudinary");
const likeRoutes = require("./routes/likeRoutes");
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Test Cloudinary connection
cloudinary.api.ping()
  .then(() => {
    console.log("Cloudinary connected successfully!");
  })
  .catch((error) => {
    console.error("Cloudinary connection error:", error.message);
  });

// Middleware
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json({ limit: "15mb" }));
app.use(cookieParser());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Atlas connected successfully!");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/blogs", blogRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("AnuBlog backend is running!");
});

// Test route
app.get("/test", (req, res) => {
  res.send("Correct AnuBlog server is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
