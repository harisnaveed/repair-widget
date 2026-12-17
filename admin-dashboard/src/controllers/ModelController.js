import {
  fetchModels,
  createModel,
  updateModel,
  deleteModel,
} from "../services/modelService.js";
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
      successMsg: req.query.success || "",
      errorMsg: req.query.error || "",
    });
  } catch (error) {
    console.error("Error fetching models:", error);

    res.status(500).render("models/all-models", {
      models: [],
      devices: [],
      brands: [],
      selectedDeviceId: "",
      selectedBrandId: "",
      successMsg: "",
      errorMsg: "Failed to load models.",
    });
  }
};

export const addModel = async (req, res) => {
  try {
    await createModel(req.body);
    res.redirect("/models?success=" + encodeURIComponent("Model created successfully."));
  } catch (error) {
    console.error("Error creating model:", error);
    res.redirect("/models?error=" + encodeURIComponent(error.message || "Failed to create model."));
  }
};

export const editModel = async (req, res) => {
  try {
    await updateModel(req.params.id, req.body);
    res.redirect("/models?success=" + encodeURIComponent("Model updated successfully."));
  } catch (error) {
    console.error("Error updating model:", error);
    res.redirect("/models?error=" + encodeURIComponent(error.message || "Failed to update model."));
  }
};

export const removeModel = async (req, res) => {
  try {
    await deleteModel(req.params.id);
    res.redirect("/models?success=" + encodeURIComponent("Model deleted successfully."));
  } catch (error) {
    console.error("Error deleting model:", error);
    res.redirect("/models?error=" + encodeURIComponent(error.message || "Failed to delete model."));
  }
};
