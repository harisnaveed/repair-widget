import { fetchActiveDevices } from "../../services/deviceService.js";

export const getActiveDevices = async (req, res) => {
  try {
    const devices = await fetchActiveDevices();

    res.status(200).json({
      success: true,
      count: devices.length,
      data: devices,
    });
  } catch (error) {
    console.error("Error fetching active devices:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch active devices.",
    });
  }
};
