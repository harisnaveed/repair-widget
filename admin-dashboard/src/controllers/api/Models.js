import mongoose from "mongoose";
import { fetchModels } from "../../services/modelService.js";

export const getModelsByDeviceAndBrand = async (req, res) => {
  try {
    const { deviceId, brandId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(deviceId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid device ID.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid brand ID.",
      });
    }

    const models = await fetchModels(deviceId, brandId);

    res.status(200).json({
      success: true,
      count: models.length,
      data: models,
    });
  } catch (error) {
    console.error("Error fetching models:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch models.",
    });
  }
};
