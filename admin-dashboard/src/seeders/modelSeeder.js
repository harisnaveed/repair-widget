import "dotenv/config";
import mongoose from "mongoose";
import slugify from "slugify";
import connectDB from "../config/db.js";
import Device from "../models/Device.js";
import Brand from "../models/Brand.js";
import Model from "../models/Model.js";

const modelsByDeviceAndBrand = [
  // ========================
  // Smartphone
  // ========================
  {
    device: "Smartphone",
    brand: "Apple",
    icon: "bi-phone",
    models: [
      "iPhone 16 Pro Max",
      "iPhone 16 Pro",
      "iPhone 16",
      "iPhone 15 Pro Max",
      "iPhone 15 Pro",
      "iPhone 15",
      "iPhone 14 Pro",
      "iPhone 14",
      "iPhone 13",
    ],
  },
  {
    device: "Smartphone",
    brand: "Samsung",
    icon: "bi-phone",
    models: [
      "Galaxy S25 Ultra",
      "Galaxy S25+",
      "Galaxy S25",
      "Galaxy S24 Ultra",
      "Galaxy S24",
      "Galaxy A55 5G",
      "Galaxy A35 5G",
      "Galaxy Z Fold 6",
      "Galaxy Z Flip 6",
    ],
  },
  {
    device: "Smartphone",
    brand: "Google",
    icon: "bi-phone",
    models: [
      "Pixel 9 Pro XL",
      "Pixel 9 Pro",
      "Pixel 9",
      "Pixel 8 Pro",
      "Pixel 8",
      "Pixel 8a",
    ],
  },
  {
    device: "Smartphone",
    brand: "OnePlus",
    icon: "bi-phone",
    models: ["OnePlus 13", "OnePlus 12", "OnePlus 12R", "OnePlus Nord 4"],
  },
  {
    device: "Smartphone",
    brand: "Xiaomi",
    icon: "bi-phone",
    models: [
      "Xiaomi 14 Ultra",
      "Xiaomi 14",
      "Redmi Note 13 Pro",
      "POCO X6 Pro",
    ],
  },
  {
    device: "Smartphone",
    brand: "Huawei",
    icon: "bi-phone",
    models: ["Huawei Pura 70 Pro", "Huawei Mate 60 Pro", "Huawei Nova 12"],
  },
  {
    device: "Smartphone",
    brand: "Sony",
    icon: "bi-phone",
    models: ["Xperia 1 VI", "Xperia 5 V", "Xperia 10 VI"],
  },

  // ========================
  // Tablet
  // ========================
  {
    device: "Tablet",
    brand: "Apple",
    icon: "bi-tablet",
    models: [
      "iPad Pro 13-inch (M4)",
      "iPad Air 11-inch (M2)",
      "iPad (10th Gen)",
      "iPad Mini (7th Gen)",
    ],
  },
  {
    device: "Tablet",
    brand: "Samsung",
    icon: "bi-tablet",
    models: ["Galaxy Tab S9 Ultra", "Galaxy Tab S9", "Galaxy Tab A9+"],
  },
  {
    device: "Tablet",
    brand: "Google",
    icon: "bi-tablet",
    models: ["Pixel Tablet"],
  },
  {
    device: "Tablet",
    brand: "Lenovo",
    icon: "bi-tablet",
    models: ["Lenovo Tab P12", "Lenovo Tab M11"],
  },

  // ========================
  // Laptop
  // ========================
  {
    device: "Laptop",
    brand: "Apple",
    icon: "bi-laptop",
    models: [
      "MacBook Pro 16-inch (M4)",
      "MacBook Pro 14-inch (M4)",
      "MacBook Air 15-inch (M3)",
      "MacBook Air 13-inch (M3)",
    ],
  },
  {
    device: "Laptop",
    brand: "Dell",
    icon: "bi-laptop",
    models: [
      "Dell XPS 15",
      "Dell XPS 13",
      "Dell Inspiron 15",
      "Dell Latitude 5450",
    ],
  },
  {
    device: "Laptop",
    brand: "HP",
    icon: "bi-laptop",
    models: [
      "HP Spectre x360",
      "HP Envy x360",
      "HP Pavilion 15",
      "HP EliteBook 840",
    ],
  },
  {
    device: "Laptop",
    brand: "Lenovo",
    icon: "bi-laptop",
    models: ["ThinkPad X1 Carbon", "Lenovo Yoga 9i", "IdeaPad Slim 5"],
  },
  {
    device: "Laptop",
    brand: "Asus",
    icon: "bi-laptop",
    models: ["ASUS ROG Zephyrus G16", "ASUS Zenbook 14 OLED"],
  },

  // ========================
  // Desktop PCs
  // ========================
  {
    device: "Desktop PCs",
    brand: "Apple",
    icon: "bi-pc-display",
    models: ["iMac 24-inch (M4)", "Mac Studio (M2 Max)", "Mac mini (M4)"],
  },
  {
    device: "Desktop PCs",
    brand: "Dell",
    icon: "bi-pc-display",
    models: ["Dell OptiPlex 7010", "Alienware Aurora R16"],
  },
  {
    device: "Desktop PCs",
    brand: "HP",
    icon: "bi-pc-display",
    models: ["HP OMEN 45L", "HP Envy Desktop"],
  },

  // ========================
  // Smartwatches
  // ========================
  {
    device: "Smartwatches",
    brand: "Apple",
    icon: "bi-smartwatch",
    models: ["Apple Watch Ultra 2", "Apple Watch Series 10", "Apple Watch SE"],
  },
  {
    device: "Smartwatches",
    brand: "Samsung",
    icon: "bi-smartwatch",
    models: ["Galaxy Watch Ultra", "Galaxy Watch 7", "Galaxy Watch 6"],
  },
  {
    device: "Smartwatches",
    brand: "Google",
    icon: "bi-smartwatch",
    models: ["Google Pixel Watch 3", "Google Pixel Watch 2"],
  },

  // ========================
  // Drones
  // ========================
  {
    device: "Drones",
    brand: "DJI",
    icon: "bi-send",
    models: ["DJI Mavic 3 Pro", "DJI Air 3", "DJI Mini 4 Pro"],
  },

  // ========================
  // Gaming Consoles
  // ========================
  {
    device: "Gaming Consoles",
    brand: "Sony",
    icon: "bi-controller",
    models: ["PlayStation 5 Pro", "PlayStation 5", "PlayStation 5 Slim"],
  },

  // ========================
  // Audio & Headphones
  // ========================
  {
    device: "Audio & Headphones",
    brand: "Apple",
    icon: "bi-headphones",
    models: ["AirPods Pro (2nd Gen)", "AirPods Max", "AirPods 4"],
  },
  {
    device: "Audio & Headphones",
    brand: "Sony",
    icon: "bi-headphones",
    models: ["Sony WH-1000XM5", "Sony WF-1000XM5"],
  },
];

const seedModels = async () => {
  try {
    await connectDB();
    console.log("🌱 Seeding Models...");

    const allDevices = await Device.find({});
    const allBrands = await Brand.find({});

    const deviceMap = new Map(allDevices.map((d) => [d.name, d._id]));
    const brandMap = new Map(allBrands.map((b) => [b.name, b._id]));

    let seededCount = 0;

    for (const group of modelsByDeviceAndBrand) {
      const deviceId = deviceMap.get(group.device);
      const brandId = brandMap.get(group.brand);

      if (!deviceId) {
        console.warn(`  ⚠️ Device "${group.device}" not found. Skipping.`);
        continue;
      }

      if (!brandId) {
        console.warn(`  ⚠️ Brand "${group.brand}" not found. Skipping.`);
        continue;
      }

      for (let index = 0; index < group.models.length; index++) {
        const modelName = group.models[index];
        const slug = slugify(modelName.replace(/\+/g, " plus"), {
          lower: true,
          strict: true,
        });

        await Model.findOneAndUpdate(
          { name: modelName },
          {
            name: modelName,
            slug,
            icon: group.icon,
            device: deviceId,
            brand: brandId,
            status: "active",
            order: index + 1,
          },
          { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
        );

        console.log(
          `  ✓ Seeded: ${group.device} → ${group.brand} → ${modelName}`,
        );
        seededCount++;
      }
    }

    console.log(`✨ Successfully seeded ${seededCount} models!`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedModels();
