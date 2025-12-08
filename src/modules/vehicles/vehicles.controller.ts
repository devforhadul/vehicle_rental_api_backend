import { Request, Response } from "express";
import { vehiclesService } from "./vehicles.service";

const createVehicle = async (req: Request, res: Response) => {
  try {
    const result = await vehiclesService.createVehicle(req.body);
    res.status(201).json({
      success: true,
      message: "Vehicle Add successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
      errors: error,
    });
  }
};

const getAllVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehiclesService.getAllVehicles();
    if (result.rows.length === 0) {
      res.send(404).json({
        success: true,
        message: "No vehicles found",
        data: result.rows,
      });
    }
    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Vehicles retrieved feaild",
    });
  }
};

// GEt Single vehicle
const getSingleVehicles = async (req: Request, res: Response) => {
  const id = req.params.vehicleId;
  try {
    const result = await vehiclesService.getSingleVehicles(id as string);

    if (result.rows.length === 0) {
      res.send(404).json({
        success: true,
        message: "No vehicles found",
        data: result.rows[0],
      });
    }
    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Vehicles retrieved feaild",
    });
  }
};

// Update vehicles admin only
const updateVehicles = async (req: Request, res: Response) => {
  const id = req.params.vehicleId;
  try {
    const result = await vehiclesService.updateVehicles(req.body, id as string);

    res.status(200).json({
      success: true,
      message: "Vehicle updated successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Vehicle updated  fail!",
      details: error
    });
  }
};

const deleteVehicles = async (req: Request, res: Response) => {
  const id = req.params.vehicleId;
  try {
    const result = await vehiclesService.deleteVehicles(id as string);

    res.status(200).json({
      success: true,
      message: "Vehicle deleted successfully",
      data: result
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "Vehicle deleted  fail!",
      details: error
    });
  }
};

export const vehiclesController = {
  createVehicle,
  getAllVehicles,
  getSingleVehicles,
  updateVehicles,
  deleteVehicles
};
