import { Router } from "express";
import { getIssuesByDevice } from "../../controllers/api/Issues.js";

const apiIssueRoutes = Router();

// GET /api/issues/:deviceId - Return active issues for a specific device
apiIssueRoutes.get("/:deviceId", getIssuesByDevice);

export default apiIssueRoutes;
