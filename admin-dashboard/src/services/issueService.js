import Issue from "../models/Issue.js";

/**
 * Fetch active issues linked to a specific device.
 */
export const fetchIssues = async (deviceId) => {
  return await Issue.find({
    device: deviceId,
    status: "active",
  }).sort({ order: 1, createdAt: -1 });
};
