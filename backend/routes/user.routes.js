import { Router } from "express";
import { register, login, getAuthUser } from "../controllers/auth.controller.js";
import { getUser, getAllUsers, updateUser, deleteUser } from "../controllers/user.controller.js";
import { verifyUser } from "../midllewares/verify-user.js";
import { verifyRole } from "../midllewares/verify-role.js";

const userRouter = Router();

// Auth routes (public)
userRouter.post("/register", register);
userRouter.post("/login", login);

// Current user (protected)
userRouter.get("/user", verifyUser, getAuthUser);

// Admin routes
userRouter.get("/users", verifyUser, verifyRole, getAllUsers);

// User self-management
userRouter.patch("/users", verifyUser, updateUser);
userRouter.delete("/users", verifyUser, deleteUser);

export default userRouter;
