import Model from "../models/Model.js";

/**
 * Fetch models (optionally filtered by deviceId and/or brandId) with device and brand populated.
 */
export const fetchModels = async (deviceId, brandId) => {
  const filter = {};
  if (deviceId) filter.device = deviceId;
  if (brandId) filter.brand = brandId;

  return await Model.find(filter)
    .populate("device")
    .populate("brand")
    .sort({ order: 1, createdAt: -1 });
};
