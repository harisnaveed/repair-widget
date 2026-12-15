import { Router } from "express";
import Brand from "../models/Brand.js";
import { getBrands } from "../controllers/BrandController.js";

const brandRoutes = Router();

// GET /brands - Display all brands
brandRoutes.get("/", getBrands);

// POST /brands/add - Create new brand
brandRoutes.post("/add", async (req, res) => {
  try {
    const { name, description, icon, status, order } = req.body;
    await Brand.create({
      name,
      description,
      icon: icon || "bi-phone",
      status: status || "active",
      order: order ? Number(order) : 0,
    });
    res.redirect("/brands");
  } catch (error) {
    console.error("Error creating brand:", error);
    res.redirect("/brands");
  }
});

export default brandRoutes;
