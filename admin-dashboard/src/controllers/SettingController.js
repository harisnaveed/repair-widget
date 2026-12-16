import {
  fetchSettings,
  updateSettingsData,
} from "../services/settingService.js";

export const getSettings = async (req, res) => {
  try {
    const settings = await fetchSettings();

    if (req.xhr || (req.headers.accept && !req.headers.accept.includes("text/html"))) {
      return res.json({
        success: true,
        data: settings,
      });
    }

    return res.render("settings/index", {
      settings,
    });
  } catch (error) {
    console.error("Error fetching settings:", error);

    if (req.xhr || (req.headers.accept && !req.headers.accept.includes("text/html"))) {
      return res.status(500).json({
        success: false,
        message: "Failed to fetch settings",
      });
    }

    return res.status(500).render("settings/index", {
      settings: {},
    });
  }
};

export const updateSettings = async (req, res) => {
  try {
    const updatedSettings = await updateSettingsData(req.body);

    return res.json({
      success: true,
      message: "Settings updated successfully",
      data: updatedSettings,
    });
  } catch (error) {
    console.error("Error updating settings:", error);
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update settings",
    });
  }
};
