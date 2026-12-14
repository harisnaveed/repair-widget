import mongoose from "mongoose";
import { fetchIssues } from "../../services/issueService.js";

export const getIssuesByDevice = async (req, res) => {
  try {
    const { deviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid device ID.",
      });
    }

    const issues = await fetchIssues(deviceId);

    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues,
    });
  } catch (error) {
    console.error("Error fetching issues:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch issues.",
    });
  }
};
