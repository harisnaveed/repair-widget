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
