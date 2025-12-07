import express, { Request, Response } from "express";
import configEnv from "./config";
import initDB, { pool } from "./config/db";
import { usersRoutes } from "./modules/users/users.routes";
import path from "path";
import { authRouter } from "./modules/auth/auth.routes";
import { vehicleRouter } from "./modules/vehicles/vehicles.routes";
const app = express();

// Parser
app.use(express.json());

// Initalize db
initDB();



// 🔐 Authentication Endpoints ==> Signin Signup
app.use("/api/v1/auth/", authRouter);

// 🚗 Vehicle Endpoints ==> 
app.use("/api/v1/vehicles", vehicleRouter);

// 👥 User Endpoints
app.use("/api/v1/users", usersRoutes);

// 📅 Booking Endpoints
// app.use("/api/v1/bookings")




// get single user
app.get("/users/:id", async (req: Request, res: Response) => {
  try {
    const getSingleData = await pool.query(`SELECT * FROM users WHERE id= $1`, [
      req.params.id,
    ]);

    if (getSingleData.rows.length === 0) {
      res.status(200).json({
        success: false,
        mess: "User not found!",
      });
    } else {
      res.status(200).json({
        success: true,
        mess: "Single data fetch successfully",
        data: getSingleData.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({ success: false, mess: error.message });
  }
});

// update data
app.put("/users/:id", async (req: Request, res: Response) => {
  try {
    const updateData = await pool.query(
      `UPDATE users SET name=$1 WHERE id = $2`,
      [req.body.name, req.params.id]
    );
    res.status(200).json({
      success: true,
      mess: "Name update successfully",
      data: updateData.rows,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, mess: error.message });
  }
});

// delete
app.delete("/users/:id", async (req: Request, res: Response) => {
  try {
    const updateData = await pool.query(`DELETE FROM users WHERE id = $1`, [
      req.params.id,
    ]);
    res.status(200).json({
      success: true,
      mess: "Delete successfully",
      data: updateData.rows,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, mess: error.message });
  }
});



app.use((req: Request, res: Response) => {
  res.status(404).json({ status: false, mess: "Route not found!", path: path });
});
app.listen(configEnv.port, () => {
  console.log(`Listening on port=> http://localhost:${configEnv.port}`);
});
