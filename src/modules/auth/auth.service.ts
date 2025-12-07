import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const createUserDB = async (payload: Record<string, unknown>) => {
  const { name, email, password, phone, role } = payload;
  const hashedPassword = await bcrypt.hash(password as string, 10);
  const result = await pool.query(
    `INSERT INTO users(name, email, password, phone, role) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [name, email, hashedPassword, phone, role]
  );
  return result;
};

const loginUserDB = async (payload: Record<string, unknown>) => {
  const { email, password } = payload;
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);
  if (result.rows.length === 0) {
    return null;
  }
  const user = result.rows[0];
  const matchPassword = await bcrypt.compare(password as string, user.password);
  if (!matchPassword) {
    return false;
  }

  return { token: null, user: user };
};

export const authService = {
  createUserDB,
  loginUserDB,
};
