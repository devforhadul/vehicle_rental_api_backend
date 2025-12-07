import { Router } from "express";
import { vehiclesController } from "./vehicles.controller";

const router = Router();

// Create Vehicle
router.post("/",vehiclesController.createVehicle);
// Get All Vehicles
router.get("/", vehiclesController.getAllVehicles);
// // Get Vehicle by ID
// router.get("/:vehicleId");
// // Update Vehicle
// router.put("/:vehicleId");
// // Delete Vehicle
// router.delete("/:vehicleId");


export const vehicleRouter = router;
