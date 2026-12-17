import {
  fetchDevices,
  createDevice,
  updateDevice,
  deleteDevice,
} from "../services/deviceService.js";

export const getDevices = async (req, res) => {
  try {
    const devices = await fetchDevices();

    res.render("devices/all-devices", {
      devices,
      successMsg: req.query.success || "",
      errorMsg: req.query.error || "",
    });
  } catch (error) {
    console.error("Error fetching devices:", error);

    res.status(500).render("devices/all-devices", {
      devices: [],
      successMsg: "",
      errorMsg: "Failed to load devices.",
    });
  }
};

export const addDevice = async (req, res) => {
  try {
    await createDevice(req.body);
    res.redirect("/devices?success=" + encodeURIComponent("Device created successfully."));
  } catch (error) {
    console.error("Error creating device:", error);
    res.redirect("/devices?error=" + encodeURIComponent(error.message || "Failed to create device."));
  }
};

export const editDevice = async (req, res) => {
  try {
    await updateDevice(req.params.id, req.body);
    res.redirect("/devices?success=" + encodeURIComponent("Device updated successfully."));
  } catch (error) {
    console.error("Error updating device:", error);
    res.redirect("/devices?error=" + encodeURIComponent(error.message || "Failed to update device."));
  }
};

export const removeDevice = async (req, res) => {
  try {
    await deleteDevice(req.params.id);
    res.redirect("/devices?success=" + encodeURIComponent("Device deleted successfully."));
  } catch (error) {
    console.error("Error deleting device:", error);
    res.redirect("/devices?error=" + encodeURIComponent(error.message || "Failed to delete device."));
  }
};
