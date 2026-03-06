import express from "express";
import {
  createUserController,
  getUserController,
  getUsersController,
  updateUserController,
  deleteUserController,s
} from "../controllers/userController.js";
import { createUserValidator, updateUserValidator } from "../validatos/userValidator.js";

const userRouter = express.Router();

userRouter.get("/", getUsersController);
userRouter.post("/", createUserValidator, createUserController);
userRouter.get("/:id", getUserController);
userRouter.put("/:id", updateUserValidator, updateUserController);
userRouter.delete("/:id", deleteUserController);

export { userRouter };
