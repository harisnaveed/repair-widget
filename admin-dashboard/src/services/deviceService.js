import slugify from "slugify";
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

export const createDevice = async ({ name, description, icon, status, order }) => {
  return await Device.create({
    name,
    description: description || "",
    icon: icon || "bi-phone",
    status: status || "active",
    order: order ? Number(order) : 0,
  });
};

export const updateDevice = async (id, { name, description, icon, status, order }) => {
  return await Device.findByIdAndUpdate(
    id,
    {
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description: description || "",
      icon: icon || "bi-phone",
      status: status || "active",
      order: order ? Number(order) : 0,
    },
    { returnDocument: "after", runValidators: true },
  );
};

export const deleteDevice = async (id) => {
  return await Device.findByIdAndDelete(id);
};
