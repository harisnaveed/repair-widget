import { Router } from "express";
import {
  getActiveBrands,
  getBrandsByDevice,
} from "../../controllers/api/Brands.js";

const apiBrandRoutes = Router();

// GET /api/brands - Return active brands as JSON
apiBrandRoutes.get("/", getActiveBrands);

// GET /api/brands/:deviceId - Return active brands for a specific device
apiBrandRoutes.get("/:deviceId", getBrandsByDevice);

export default apiBrandRoutes;
