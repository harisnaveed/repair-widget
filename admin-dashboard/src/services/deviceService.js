import Device from "../models/Device.js";

/**
 * Fetch all devices sorted by display order (ascending), then newest first.
 */
export const fetchDevices = async () => {
  return await Device.find().sort({ order: 1, createdAt: -1 });
};

/**
 * Fetch only active devices for public/widget consumption.
 */
export const fetchActiveDevices = async () => {
  return await Device.find({ status: "active" }).sort({
    order: 1,
    createdAt: -1,
  });
};
