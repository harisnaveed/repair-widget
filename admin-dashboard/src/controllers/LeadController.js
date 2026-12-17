import { createLead, fetchLeads } from "../services/leadService.js";
import {
  sendAdminLeadNotification,
  sendClientLeadConfirmation,
} from "./emailController.js";

export const getWidgetLeadsPage = async (req, res) => {
  try {
    const leads = await fetchLeads();
    res.render("leads/widget-leads", { leads });
  } catch (error) {
    console.error("Error rendering widget leads page:", error);
    res.status(500).render("leads/widget-leads", { leads: [] });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await fetchLeads();
    res.status(200).json({
      success: true,
      count: leads.length,
      data: leads,
    });
  } catch (error) {
    console.error("Error fetching leads:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch leads.",
    });
  }
};

export const submitLead = async (req, res) => {
  try {
    const lead = await createLead(req.body);

    // Send admin & client notifications without failing the lead submission if email fails
    try {
      await Promise.all([
        sendAdminLeadNotification(lead),
        sendClientLeadConfirmation(lead),
      ]);
    } catch (emailError) {
      console.error("Failed to send lead notification emails:", emailError);
    }

    res.status(201).json({
      success: true,
      message: "Repair request submitted successfully.",
      data: lead,
    });
  } catch (error) {
    console.error("Error creating lead:", error);
    const status = error.name === "ValidationError" ? 400 : 500;
    res.status(status).json({
      success: false,
      message: error.message || "Failed to submit repair request.",
    });
  }
};
