import { Router } from "express";
import {
  getUsers,
  addUser,
  editUser,
  toggleStatus,
  removeUser,
} from "../controllers/UserController.js";

const userRoutes = Router();

userRoutes.get("/", getUsers);
userRoutes.post("/add", addUser);
userRoutes.post("/edit/:id", editUser);
userRoutes.post("/toggle-status/:id", toggleStatus);
userRoutes.post("/delete/:id", removeUser);

export default userRoutes;
