import { Router } from "express";
import {
  getSettings,
  updateSettings,
} from "../controllers/SettingController.js";

const settingRoutes = Router();

// GET /settings - Fetch admin settings
settingRoutes.get("/", getSettings);

// PUT /settings - Update admin settings
settingRoutes.put("/", updateSettings);

export default settingRoutes;
