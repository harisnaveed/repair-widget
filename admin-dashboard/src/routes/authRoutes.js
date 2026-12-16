import { Router } from "express";
import {
  getLogin,
  loginUser,
  logoutUser,
} from "../controllers/authController.js";

const authRoutes = Router();

authRoutes.get("/login", getLogin);
authRoutes.post("/login", loginUser);
authRoutes.post("/logout", logoutUser);

export default authRoutes;
