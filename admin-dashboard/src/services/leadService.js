import Lead from "../models/Lead.js";

/**
 * Create a new repair lead from widget submission.
 */
export const createLead = async (payload) => {
  return await Lead.create({
    device: payload.device,
    brand: payload.brand,
    model: payload.model,
    issues: payload.issues ?? [],
    firstName: payload.firstName,
    lastName: payload.lastName,
    email: payload.email,
    phone: payload.phone,
    message: payload.message ?? "",
  });
};

/**
 * Fetch all leads sorted newest first.
 */
export const fetchLeads = async () => {
  return await Lead.find().sort({ createdAt: -1 });
};
