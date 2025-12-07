import { pool } from "../../config/db";

const getAllUsers = async () => {
  const getAllUsers = await pool.query(`SELECT * FROM users`);
  return getAllUsers;
};

export const usersServices = {
    getAllUsers
}