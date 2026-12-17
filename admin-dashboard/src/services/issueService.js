import slugify from "slugify";
import Issue from "../models/Issue.js";

/**
 * Fetch issues (optionally filtered by deviceId) sorted by order, then newest first.
 */
export const fetchIssues = async (deviceId) => {
  const filter = deviceId ? { device: deviceId } : {};
  return await Issue.find(filter)
    .populate("device")
    .sort({ order: 1, createdAt: -1 });
};

export const createIssue = async ({
  name,
  device,
  description,
  icon,
  status,
  order,
}) => {
  return await Issue.create({
    name,
    device,
    description: description || "",
    icon: icon || "bi-tools",
    status: status || "active",
    order: order ? Number(order) : 0,
  });
};

export const updateIssue = async (
  id,
  { name, device, description, icon, status, order },
) => {
  return await Issue.findByIdAndUpdate(
    id,
    {
      name,
      slug: slugify(name, { lower: true, strict: true }),
      device,
      description: description || "",
      icon: icon || "bi-tools",
      status: status || "active",
      order: order ? Number(order) : 0,
    },
    { returnDocument: "after", runValidators: true },
  );
};

export const deleteIssue = async (id) => {
  return await Issue.findByIdAndDelete(id);
};
