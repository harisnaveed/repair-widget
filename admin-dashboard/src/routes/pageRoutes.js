import { Router } from "express";
import deviceRoutes from "./deviceRoutes.js";
import brandRoutes from "./brandRoutes.js";
import modelRoutes from "./modelRoutes.js";
import issueRoutes from "./issueRoutes.js";
import leadRoutes from "./leadRoutes.js";

const pageRoutes = Router();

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

export default pageRoutes;
