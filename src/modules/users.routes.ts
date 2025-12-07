import { Request, Response, Router } from "express";
import { pool } from "../config/db";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  try {
    const fetchData = await pool.query(`SELECT * FROM users`);
    res.status(200).json({
      success: true,
      mess: "Data fetch successfully",
      data: fetchData.rows,
    });
  } catch (error: any) {
    res
      .status(500)
      .json({ success: false, message: error.message, details: error });
  }
});

export const usersRoutes = router;
