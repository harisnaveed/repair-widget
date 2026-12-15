import { Router } from "express";
import Model from "../models/Model.js";
import { getModels } from "../controllers/ModelController.js";

const modelRoutes = Router();

// GET /models - Display all models
modelRoutes.get("/", getModels);

// POST /models/add - Create new model
modelRoutes.post("/add", async (req, res) => {
  try {
    const { name, device, brand, description, icon, status, order } = req.body;
    await Model.create({
      name,
      device,
      brand,
      description,
      icon: icon || "bi-phone",
      status: status || "active",
      order: order ? Number(order) : 0,
    });
    res.redirect("/models");
  } catch (error) {
    console.error("Error creating model:", error);
    res.redirect("/models");
  }
});

export default modelRoutes;
