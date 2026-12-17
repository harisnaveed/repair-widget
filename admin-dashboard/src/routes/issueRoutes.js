import { Router } from "express";
import {
  getIssues,
  addIssue,
  editIssue,
  removeIssue,
} from "../controllers/IssueController.js";

const issueRoutes = Router();

issueRoutes.get("/", getIssues);
issueRoutes.post("/add", addIssue);
issueRoutes.post("/edit/:id", editIssue);
issueRoutes.post("/delete/:id", removeIssue);

export default issueRoutes;
