
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("./models/admin");

async function verifyAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD;

    const admin = await Admin.findOne({ email }).select("+password");

    console.log("Database:", mongoose.connection.name);
    console.log("Admin found:", !!admin);

    if (admin) {
      const match = await bcrypt.compare(password, admin.password);
      console.log("Password matches:", match);
    }
  } catch (error) {
    console.log("Verification error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

verifyAdmin();
