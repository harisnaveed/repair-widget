import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const seedAdmin = async () => {
  await connectDB();

  const email = "admin@repairwidget.com";
  const existing = await User.findOne({ email });

  if (!existing) {
    const password = await bcrypt.hash("Admin@123", 12);
    await User.create({
      name: "Admin",
      email,
      password,
      role: "admin",
      status: "active",
    });
    console.log("Admin user created");
  } else {
    console.log("Admin user already exists");
  }

  await mongoose.disconnect();
};

seedAdmin();
