import { Router } from "express";
import {
  getDevices,
  addDevice,
  editDevice,
  removeDevice,
} from "../controllers/DeviceController.js";

const deviceRoutes = Router();

deviceRoutes.get("/", getDevices);
deviceRoutes.post("/add", addDevice);
deviceRoutes.post("/edit/:id", editDevice);
deviceRoutes.post("/delete/:id", removeDevice);

export default deviceRoutes;
