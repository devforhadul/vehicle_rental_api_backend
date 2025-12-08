import { Router } from "express";
import { vehiclesController } from "./vehicles.controller";
import auth from "../../middleware/auth";

const router = Router();

// Create Vehicle
router.post("/", auth("admin"), vehiclesController.createVehicle);
// Get All Vehicles
router.get("/", vehiclesController.getAllVehicles);
// Get Vehicle by ID
router.get("/:vehicleId", vehiclesController.getSingleVehicles);
// Update Vehicle
router.put("/:vehicleId", auth("admin"), vehiclesController.updateVehicles);
// Delete Vehicle
router.delete("/:vehicleId", auth("admin"), vehiclesController.deleteVehicles);

export const vehicleRouter = router;
