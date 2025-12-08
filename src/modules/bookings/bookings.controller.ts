import { Request, Response } from "express";
import { bookingsService } from "./bookings.service";

interface User {
  id: number;
  role: "admin" | "customer";
  email?: string;
}


const createBooking = async (req: Request, res: Response) => {
  try {
    const result = await bookingsService.createBookingService(req.body);
    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
};

const getAllBookings = async (req: Request, res: Response) => {
  try {
    const user = req?.user; // from verifyLogin middleware
    if (!user) {
      return;
    }
    const data = await bookingsService.getAllBookingsService(user as User);

    res.status(200).json({
      success: true,
      message:
        user.role === "admin"
          ? "Bookings retrieved successfully"
          : "Your bookings retrieved successfully",
      data,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Booking
const updateBookings = async (req: Request, res: Response) => {
  const id = req.params.bookingId;
  try {
    const user = req?.user; // from verifyLogin middleware
    if (!user) {
      return;
    }
    const data = await bookingsService.updateBookingsService(req.body, id as string);

    res.status(200).json({
      success: true,
      message:
        user.role === "admin"
          ? "Bookings retrieved successfully"
          : "Your bookings retrieved successfully",
      data,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const bookingControllers = {
  createBooking,
  getAllBookings,
  updateBookings,
};
