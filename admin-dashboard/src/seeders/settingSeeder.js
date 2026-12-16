import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Setting from "../models/Setting.js";

const defaultSettings = {
  business_name: "RepairWidget",
  email: "support@repairwidget.com",
  phone: "+1 (555) 123-4567",
  address: "123 Repair Street, Tech City, USA",
  map_link: "https://maps.google.com/?q=123+Repair+Street+Tech+City",
  admin_notification_email: process.env.ADMIN_EMAIL || "admin@repairwidget.com",
};

const seedSettings = async () => {
  try {
    await connectDB();

    const existing = await Setting.findOne();
    if (existing) {
      console.log("ℹ️ Settings already exist. Skipping seed.");
    } else {
      await Setting.create(defaultSettings);
      console.log("✅ Default settings seeded successfully.");
    }
  } catch (error) {
    console.error("❌ Error seeding settings:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedSettings();
