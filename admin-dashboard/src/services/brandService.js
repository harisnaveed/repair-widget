import slugify from "slugify";
import Brand from "../models/Brand.js";
import DeviceBrand from "../models/DeviceBrand.js";

/**
 * Fetch all brands sorted by display order (ascending), then newest first.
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

  return links.map((link) => link.brand).filter(Boolean);
};

export const createBrand = async ({ name, description, icon, status, order }) => {
  return await Brand.create({
    name,
    description: description || "",
    icon: icon || "bi-phone",
    status: status || "active",
    order: order ? Number(order) : 0,
  });
};

export const updateBrand = async (id, { name, description, icon, status, order }) => {
  return await Brand.findByIdAndUpdate(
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

export const deleteBrand = async (id) => {
  return await Brand.findByIdAndDelete(id);
};
