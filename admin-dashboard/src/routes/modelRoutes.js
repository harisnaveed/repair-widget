import { Router } from "express";
import {
  getModels,
  addModel,
  editModel,
  removeModel,
} from "../controllers/ModelController.js";

const modelRoutes = Router();

modelRoutes.get("/", getModels);
modelRoutes.post("/add", addModel);
modelRoutes.post("/edit/:id", editModel);
modelRoutes.post("/delete/:id", removeModel);

export default modelRoutes;
