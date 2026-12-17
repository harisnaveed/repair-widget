import {
  fetchIssues,
  createIssue,
  updateIssue,
  deleteIssue,
} from "../services/issueService.js";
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
      successMsg: req.query.success || "",
      errorMsg: req.query.error || "",
    });
  } catch (error) {
    console.error("Error fetching issues:", error);

    res.status(500).render("issues/all-issues", {
      issues: [],
      devices: [],
      selectedDeviceId: "",
      successMsg: "",
      errorMsg: "Failed to load issues.",
    });
  }
};

export const addIssue = async (req, res) => {
  try {
    await createIssue(req.body);
    const redirectUrl = req.body.device
      ? `/issues?deviceId=${encodeURIComponent(req.body.device)}&success=${encodeURIComponent("Issue created successfully.")}`
      : `/issues?success=${encodeURIComponent("Issue created successfully.")}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.error("Error creating issue:", error);
    res.redirect("/issues?error=" + encodeURIComponent(error.message || "Failed to create issue."));
  }
};

export const editIssue = async (req, res) => {
  try {
    await updateIssue(req.params.id, req.body);
    const redirectUrl = req.body.device
      ? `/issues?deviceId=${encodeURIComponent(req.body.device)}&success=${encodeURIComponent("Issue updated successfully.")}`
      : `/issues?success=${encodeURIComponent("Issue updated successfully.")}`;
    res.redirect(redirectUrl);
  } catch (error) {
    console.error("Error updating issue:", error);
    res.redirect("/issues?error=" + encodeURIComponent(error.message || "Failed to update issue."));
  }
};

export const removeIssue = async (req, res) => {
  try {
    await deleteIssue(req.params.id);
    res.redirect("/issues?success=" + encodeURIComponent("Issue deleted successfully."));
  } catch (error) {
    console.error("Error deleting issue:", error);
    res.redirect("/issues?error=" + encodeURIComponent(error.message || "Failed to delete issue."));
  }
};
