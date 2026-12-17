import slugify from "slugify";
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

export const createModel = async ({
  name,
  device,
  brand,
  description,
  icon,
  status,
  order,
}) => {
  return await Model.create({
    name,
    device,
    brand,
    description: description || "",
    icon: icon || "bi-phone",
    status: status || "active",
    order: order ? Number(order) : 0,
  });
};

export const updateModel = async (
  id,
  { name, device, brand, description, icon, status, order },
) => {
  return await Model.findByIdAndUpdate(
    id,
    {
      name,
      slug: slugify(name, { lower: true, strict: true }),
      device,
      brand,
      description: description || "",
      icon: icon || "bi-phone",
      status: status || "active",
      order: order ? Number(order) : 0,
    },
    { returnDocument: "after", runValidators: true },
  );
};

export const deleteModel = async (id) => {
  return await Model.findByIdAndDelete(id);
};
