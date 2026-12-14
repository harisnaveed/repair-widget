import "dotenv/config";
import mongoose from "mongoose";
import slugify from "slugify";
import connectDB from "../config/db.js";
import Device from "../models/Device.js";
import Issue from "../models/Issue.js";

const deviceIssuesMap = {
  Smartphone: [
    { name: "Screen Replacement", icon: "bi-phone", description: "Cracked, shattered, or unresponsive display." },
    { name: "Battery Replacement", icon: "bi-battery-half", description: "Fast draining, swollen, or dead battery." },
    { name: "Charging Port", icon: "bi-plug", description: "Loose charging cable or not charging properly." },
    { name: "Speaker Issue", icon: "bi-volume-up", description: "Low, distorted, or no audio from speaker." },
    { name: "Carrier Unlock", icon: "bi-unlock", description: "Unlock device for use with any carrier." },
    { name: "Not Turning On", icon: "bi-power", description: "Device fails to power on or stuck on boot." },
    { name: "Camera Repair", icon: "bi-camera", description: "Blurry photos, cracked lens, or camera not opening." },
    { name: "Water Damage", icon: "bi-droplet", description: "Liquid spill diagnostics and ultrasonic cleaning." },
  ],
  Tablet: [
    { name: "Screen Replacement", icon: "bi-tablet", description: "Cracked glass or faulty touch digitizer." },
    { name: "Battery Replacement", icon: "bi-battery-half", description: "Battery draining quickly or not holding charge." },
    { name: "Charging Port", icon: "bi-plug", description: "Charging port damaged or not detecting cable." },
    { name: "Speaker Issue", icon: "bi-volume-up", description: "No sound or crackling audio output." },
    { name: "Not Turning On", icon: "bi-power", description: "Tablet will not power on or boot." },
  ],
  Laptop: [
    { name: "Screen Replacement", icon: "bi-laptop", description: "Broken LCD/LED panel or backlight failure." },
    { name: "Battery Replacement", icon: "bi-battery-half", description: "Laptop only runs when plugged in." },
    { name: "Charging Port", icon: "bi-plug", description: "DC jack or USB-C charging port repair." },
    { name: "Keyboard Replacement", icon: "bi-keyboard", description: "Sticking, missing, or unresponsive keys." },
    { name: "Speaker Issue", icon: "bi-volume-up", description: "Internal speakers not working or distorted." },
    { name: "Not Turning On", icon: "bi-power", description: "No power, motherboard, or boot issue." },
  ],
  "Desktop PCs": [
    { name: "Not Turning On", icon: "bi-power", description: "PSU, motherboard, or power switch failure." },
    { name: "Overheating / Fan Noise", icon: "bi-fan", description: "Thermal paste, fan, or cooling repair." },
    { name: "Storage / OS Issue", icon: "bi-hdd", description: "SSD/HDD upgrade or operating system repair." },
    { name: "Port / Connectivity Issue", icon: "bi-plug", description: "Broken USB, HDMI, or audio ports." },
  ],
  Smartwatches: [
    { name: "Screen Replacement", icon: "bi-smartwatch", description: "Cracked watch glass or OLED replacement." },
    { name: "Battery Replacement", icon: "bi-battery-half", description: "Watch battery draining rapidly." },
    { name: "Not Turning On", icon: "bi-power", description: "Watch not charging or powering on." },
  ],
  Drones: [
    { name: "Gimbal / Camera Repair", icon: "bi-camera", description: "Gimbal calibration or camera module repair." },
    { name: "Battery / Charging Issue", icon: "bi-battery-half", description: "Power or charging system diagnostics." },
    { name: "Not Turning On", icon: "bi-power", description: "Drone fails to power on after impact." },
  ],
  "Gaming Consoles": [
    { name: "HDMI Port Repair", icon: "bi-plug", description: "No video signal or bent HDMI pins." },
    { name: "Not Turning On", icon: "bi-power", description: "Power supply or motherboard failure." },
    { name: "Overheating / Cleaning", icon: "bi-fan", description: "Loud fan, thermal paste, and dust cleaning." },
  ],
  "Audio & Headphones": [
    { name: "Battery Replacement", icon: "bi-battery-half", description: "Short battery life or one side not charging." },
    { name: "Speaker / Driver Issue", icon: "bi-volume-up", description: "No sound, crackling, or low volume." },
    { name: "Charging Port / Case", icon: "bi-plug", description: "Charging port or case not charging." },
  ],
};

const seedIssues = async () => {
  try {
    await connectDB();
    console.log("🌱 Seeding Issues...");

    const allDevices = await Device.find({});
    const deviceMap = new Map(allDevices.map((d) => [d.name, d._id]));

    let seededCount = 0;

    for (const [deviceName, issues] of Object.entries(deviceIssuesMap)) {
      const deviceId = deviceMap.get(deviceName);

      if (!deviceId) {
        console.warn(`  ⚠️ Device "${deviceName}" not found in DB. Skipping.`);
        continue;
      }

      for (let index = 0; index < issues.length; index++) {
        const issue = issues[index];
        const slug = slugify(issue.name, { lower: true, strict: true });

        await Issue.findOneAndUpdate(
          { device: deviceId, slug },
          {
            ...issue,
            slug,
            device: deviceId,
            status: "active",
            order: index + 1,
          },
          { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
        );

        console.log(`  ✓ Seeded: ${deviceName} → ${issue.name}`);
        seededCount++;
      }
    }

    console.log(`✨ Successfully seeded ${seededCount} issues!`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedIssues();
