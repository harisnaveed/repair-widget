import { Router } from "express";
import Issue from "../models/Issue.js";
import { getIssues } from "../controllers/IssueController.js";

const issueRoutes = Router();

// GET /issues - Display all issues
issueRoutes.get("/", getIssues);

// POST /issues/add - Create new issue
issueRoutes.post("/add", async (req, res) => {
  try {
    const { name, device, description, icon, status, order } = req.body;
    await Issue.create({
      name,
      device,
      description,
      icon: icon || "bi-tools",
      status: status || "active",
      order: order ? Number(order) : 0,
    });
    res.redirect("/issues");
  } catch (error) {
    console.error("Error creating issue:", error);
    res.redirect("/issues");
  }
});

export default issueRoutes;
