import { Router } from "express";
import { getLeads, submitLead } from "../controllers/LeadController.js";

const leadRoutes = Router();

// GET /api/leads - Fetch all leads
leadRoutes.get("/", getLeads);

// POST /api/leads - Create a new lead from widget
leadRoutes.post("/", submitLead);

export default leadRoutes;
