import { Router } from "express";
import { getModelsByDeviceAndBrand } from "../../controllers/api/Models.js";

const apiModelRoutes = Router();

// GET /api/models/:deviceId/:brandId - Return active models for a specific device & brand
apiModelRoutes.get("/:deviceId/:brandId", getModelsByDeviceAndBrand);

export default apiModelRoutes;
