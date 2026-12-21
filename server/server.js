
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cookieParser = require("cookie-parser");

// Load environment variables first
require("dotenv").config();

// Import Cloudinary and routes
const cloudinary = require("./config/cloudinary");
const likeRoutes = require("./routes/likeRoutes");
const authRoutes = require("./routes/authRoutes");
const blogRoutes = require("./routes/blogRoutes");

const app = express();

// Allowed frontend URLs
const allowedOrigins = [
  "http://localhost:5173",
  "https://ra9.vercel.app",
  "https://ra9-git-main-manvendra15.vercel.app",
  "https://ra9-m5kcrvm9a-manvendra15.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));

app.use(express.json({ limit: "15mb" }));
app.use(cookieParser());

// Test Cloudinary connection
cloudinary.api.ping()
  .then(() => {
    console.log("Cloudinary connected successfully!");
  })
  .catch((error) => {
    console.error("Cloudinary connection error:", error.message);
  });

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

app.get("/test", (req, res) => {
  res.send("Correct AnuBlog server is running!");
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
