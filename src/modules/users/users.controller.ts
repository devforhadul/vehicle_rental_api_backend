import { Request, Response } from "express";
import { usersServices } from "./users.service";
import { JwtPayload } from "jsonwebtoken";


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

//======================================================================================//
const updateUsers = async (req: Request, res: Response) => {
  const user = req.user;
  try {
    const updateData = await usersServices.updateUserService(req.body,user as JwtPayload, req.params.userId)
    res.status(200).json({
      success: true,
      mess: "update successfully",
      data: updateData,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, mess: error.message });
  }
};

//========================================================================================//
const deleteUsers = async (req: Request, res: Response) => {
  try {
    const updateData = await usersServices.deleteUsers(req.params.userId as string)
    res.status(200).json({
      success: true,
      mess: "Delete successfully",
    });
  } catch (error: any) {
    res.status(500).json({ success: false, mess: error.message });
  }
};

export const usersControllers = {
  getAllUsers,
  updateUsers,
  deleteUsers,
};
