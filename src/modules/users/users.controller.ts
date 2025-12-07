import { Request, Response } from "express";
import { pool } from "../../config/db";
import { usersServices } from "./users.service";

const getAllUsers = async (req: Request, res: Response) => {
  try {
    const getAllUsers = await usersServices.getAllUsers();
    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: getAllUsers.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: "User registered feaild",
    });
  }
};

export const usersControllers = {
  getAllUsers,
};
