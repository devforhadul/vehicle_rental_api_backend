import express, { json, Request, Response } from "express";
import initDB, { pool } from "./config/db";
import configEnv from "./config";
import { usersRoutes } from "./modules/users.routes";
const app = express();

// Parser
app.use(express.json());

// Initalize db
initDB();

app.get("/", (req: Request, res: Response) => {
  res.send("Hi! Server is running man");
});

// Create user
app.post("/users", async (req: Request, res: Response) => {
  const { name, email, password, phone, role } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO users(name, email, password, phone, role) VALUES($1, $2, $3, $4, $5) RETURNING *`,
      [name, email, password, phone, role]
    );

    res.status(201).json({
      success: true,
      message: "Data inserted successfully",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.use("/users", usersRoutes);
// Get all user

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

// app.get("", (req: Request, res: Response) => {
//   res.status(404).json({status: false, mess: "Route not found!", path: path})
// });

app.listen(configEnv.port, () => {
  console.log(`Listening on port=> http://localhost:${configEnv.port}`);
});
