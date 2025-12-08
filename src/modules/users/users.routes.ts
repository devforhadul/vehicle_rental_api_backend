import { Router } from "express";
import { usersControllers } from "./users.controller";
import auth from "../../middleware/auth";

const router = Router();

// get All users
router.get("/", auth("admin"), usersControllers.getAllUsers);
// update users
router.put("/:userId", auth("admin", "customer"), usersControllers.updateUsers);
// delete users
router.delete("/:userId", auth("admin"), usersControllers.deleteUsers);

export const usersRoutes = router;
