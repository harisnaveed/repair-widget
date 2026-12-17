import { Router } from "express";
import { getDashboardStats } from "../services/dashboardService.js";
import deviceRoutes from "./deviceRoutes.js";
import brandRoutes from "./brandRoutes.js";
import modelRoutes from "./modelRoutes.js";
import issueRoutes from "./issueRoutes.js";
import userRoutes from "./userRoutes.js";
import { getWidgetLeadsPage } from "../controllers/LeadController.js";
import leadRoutes from "./leadRoutes.js";
import settingRoutes from "./settingRoutes.js";
import authRoutes from "./authRoutes.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";

const pageRoutes = Router();

// 1. Public auth routes FIRST
pageRoutes.use(authRoutes);

// 2. Protect everything below this line
pageRoutes.use(isAuthenticated);

pageRoutes.get("/", async (req, res) => {
  try {
    const { preset = "all", startDate = "", endDate = "" } = req.query;
    const data = await getDashboardStats({ preset, startDate, endDate });
    res.render("dashboard", data);
  } catch (error) {
    console.error("Error loading dashboard:", error);
    res.render("dashboard", {
      stats: {
        totalDevices: 0,
        totalBrands: 0,
        totalModels: 0,
        totalIssues: 0,
        totalLeads: 0,
      },
      recentLeads: [],
      leadsByDevice: [],
      chartData: { labels: [], counts: [] },
      filters: { preset: "all", startDate: "", endDate: "" },
    });
  }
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
pageRoutes.use("/users", userRoutes);
pageRoutes.get("/widget-leads", getWidgetLeadsPage);
pageRoutes.get("/icons", (req, res) => {
  res.render("icons");
});
pageRoutes.use("/leads", leadRoutes);
pageRoutes.use("/settings", settingRoutes);

export default pageRoutes;
