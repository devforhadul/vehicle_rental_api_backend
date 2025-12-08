import { pool } from "../../config/db";

const getAllUsers = async () => {
  const getAllUsers = await pool.query(`SELECT * FROM users`);
  return getAllUsers;
};

const updateUsers = async (payload: Record<string, unknown>, id: any) => {
  const result = await pool.query(`UPDATE users SET name=$1 WHERE id = $2`, [
    payload.name,
    id,
  ]);
  
  return result;
};


const deleteUsers = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result;
};


export const usersServices = {
  getAllUsers,
  updateUsers,
  deleteUsers,
};
