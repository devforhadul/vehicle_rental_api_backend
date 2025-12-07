import { Router } from "express";
import { usersControllers } from "./users.controller";

const router = Router();

router.get("/", usersControllers.getAllUsers);
// router.put("/:userId", usersControllers.getAllUsers);
// router.delete("/:userId", usersControllers.getAllUsers);

export const usersRoutes = router;
