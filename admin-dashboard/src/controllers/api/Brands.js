import mongoose from "mongoose";
import {
  fetchActiveBrands,
  fetchActiveBrandsByDevice,
} from "../../services/brandService.js";

export const getBrandsByDevice = async (req, res) => {
  try {
    const { deviceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid device ID.",
      });
    }

    const brands = await fetchActiveBrandsByDevice(deviceId);

    res.status(200).json({
      success: true,
      count: brands.length,
      data: brands,
    });
  } catch (error) {
    console.error("Error fetching brands for device:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch brands for this device.",
    });
  }
};

export const getActiveBrands = async (req, res) => {
  try {
    const brands = await fetchActiveBrands();

    res.status(200).json({
      success: true,
      count: brands.length,
      data: brands,
    });
  } catch (error) {
    console.error("Error fetching active brands:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch active brands.",
    });
  }
};
