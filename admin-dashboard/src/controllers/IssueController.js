import { fetchIssues } from "../services/issueService.js";
import { fetchActiveDevices } from "../services/deviceService.js";

export const getIssues = async (req, res) => {
  try {
    const devices = await fetchActiveDevices();
    const selectedDeviceId =
      req.query.deviceId || (devices[0]?._id?.toString() ?? "");

    const issues = await fetchIssues(selectedDeviceId);

    res.render("issues/all-issues", {
      issues,
      devices,
      selectedDeviceId,
    });
  } catch (error) {
    console.error("Error fetching issues:", error);

    res.status(500).render("issues/all-issues", {
      issues: [],
      devices: [],
      selectedDeviceId: "",
    });
  }
};
