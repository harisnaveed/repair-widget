import { Router } from "express";
import { getActiveDevices } from "../../controllers/api/Devices.js";

const apiDeviceRoutes = Router();

// GET /api/devices - Return active devices as JSON for the widget frontend
apiDeviceRoutes.get("/", getActiveDevices);

export default apiDeviceRoutes;
