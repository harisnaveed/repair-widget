import Brand from "../models/Brand.js";
import DeviceBrand from "../models/DeviceBrand.js";

/**
 * Fetch all brand sorted by display order (ascending), then newest first.
 */
export const fetchBrands = async () => {
  return await Brand.find().sort({ order: 1, createdAt: -1 });
};

/**
 * Fetch only active brands for public/widget consumption.
 */
export const fetchActiveBrands = async () => {
  return await Brand.find({ status: "active" }).sort({
    order: 1,
    createdAt: -1,
  });
};

/**
 * Fetch active brands linked to a specific device via the DeviceBrand pivot.
 */
export const fetchActiveBrandsByDevice = async (deviceId) => {
  const links = await DeviceBrand.find({
    device: deviceId,
    status: "active",
  })
    .sort({ order: 1, createdAt: -1 })
    .populate({
      path: "brand",
      match: { status: "active" },
    });

  // When a Brand itself is inactive, populate() sets link.brand to null -> filter it out
  return links.map((link) => link.brand).filter(Boolean);
};