import { fetchModels } from "../services/modelService.js";
import { fetchDevices } from "../services/deviceService.js";
import { fetchBrands } from "../services/brandService.js";

export const getModels = async (req, res) => {
  try {
    const selectedDeviceId = req.query.deviceId || "";
    const selectedBrandId = req.query.brandId || "";

    const [models, devices, brands] = await Promise.all([
      fetchModels(selectedDeviceId, selectedBrandId),
      fetchDevices(),
      fetchBrands(),
    ]);

    res.render("models/all-models", {
      models,
      devices,
      brands,
      selectedDeviceId,
      selectedBrandId,
    });
  } catch (error) {
    console.error("Error fetching models:", error);

    res.status(500).render("models/all-models", {
      models: [],
      devices: [],
      brands: [],
      selectedDeviceId: "",
      selectedBrandId: "",
    });
  }
};
