import { fetchDevices } from "../services/deviceService.js";

export const getDevices = async (req, res) => {
  try {
    const devices = await fetchDevices();

    res.render("devices/all-devices", {
      devices,
    });
  } catch (error) {
    console.error("Error fetching devices:", error);

    res.status(500).render("devices/all-devices", {
      devices: [],
    });
  }
};
