import Model from "../models/Model.js";

/**
 * Fetch active models linked to a specific device and brand.
 */
export const fetchModels = async (deviceId, brandId) => {
  return await Model.find({
    device: deviceId,
    brand: brandId,
    status: "active",
  }).sort({ order: 1, createdAt: -1 });
};
