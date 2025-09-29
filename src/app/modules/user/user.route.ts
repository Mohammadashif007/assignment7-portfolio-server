// src/modules/user/user.routes.ts
import { Router } from "express";
import { UserController } from "./user.controller";

const router = Router();

router.post(
    "/register",
    
    UserController.createUser
);

router.delete("/:id", UserController.deleteUser);

router.get("/", UserController.getAllUsers);

export const UserRouter = router;
