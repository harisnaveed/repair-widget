import { Router } from "express";
import {
  getBrands,
  addBrand,
  editBrand,
  removeBrand,
} from "../controllers/BrandController.js";

const brandRoutes = Router();

brandRoutes.get("/", getBrands);
brandRoutes.post("/add", addBrand);
brandRoutes.post("/edit/:id", editBrand);
brandRoutes.post("/delete/:id", removeBrand);

export default brandRoutes;
