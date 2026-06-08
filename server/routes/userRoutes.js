import protect from "../middlewares/authMiddleware.js";
import express from "express";

import {
  getUserById,
  getUserResumes,
  loginUser,
  registerUser,
  forgotPassword,
  resetPassword,
  updateUser,
  changePassword,
} from "../controllers/userController.js";

import upload from "../configs/multer.js";

const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);
userRouter.post("/forgot-password", forgotPassword);
userRouter.post("/reset-password", resetPassword);
userRouter.post("/data", protect, getUserById);
userRouter.get("/resumes", protect, getUserResumes);
userRouter.put("/update", protect, upload.single("image"), updateUser);
userRouter.put("/change-password", protect, changePassword);

export default userRouter;
