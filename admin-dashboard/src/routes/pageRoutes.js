import { Router } from "express";
import deviceRoutes from "./deviceRoutes.js";
import brandRoutes from "./brandRoutes.js";
import modelRoutes from "./modelRoutes.js";
import issueRoutes from "./issueRoutes.js";
import leadRoutes from "./leadRoutes.js";
import settingRoutes from "./settingRoutes.js";
import authRoutes from "./authRoutes.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const pageRoutes = Router();

// 1. Public auth routes FIRST
pageRoutes.use(authRoutes);

// 2. Protect everything below this line
pageRoutes.use(isAuthenticated);

pageRoutes.get("/", (req, res) => {
  res.render("dashboard");
});

pageRoutes.get("/tables", (req, res) => {
  res.render("tables");
});

pageRoutes.get("/products", (req, res) => {
  res.render("products");
});

pageRoutes.get("/modals", (req, res) => {
  res.render("modals");
});

pageRoutes.get("/forms", (req, res) => {
  res.render("forms");
});

pageRoutes.use("/devices", deviceRoutes);
pageRoutes.use("/brands", brandRoutes);
pageRoutes.use("/models", modelRoutes);
pageRoutes.use("/issues", issueRoutes);
pageRoutes.use("/leads", leadRoutes);
pageRoutes.use("/settings", settingRoutes);

export default pageRoutes;
