import { pool } from "../../config/db";

const getAllUsers = async () => {
  const getAllUsers = await pool.query(`SELECT * FROM users`);
  return getAllUsers;
};
//===========================================================//

const updateUserService = async (
  payload: Record<string, any>,
  user: Record<string, any>,
  idParam: any
) => {
  const id = Number(idParam);

  // Customer restrictions
  if (user.role === "customer") {
    // 1. Customer cannot update other users
    if (Number(user.id) !== id) {
      throw new Error("You can only update your own profile");
    }

    // 2. Customer cannot update role
    delete payload.role;
  }

  // Extract fields
  const { name, email, phone, role } = payload;

  // UPDATE query
  const result = await pool.query(
    `
    UPDATE users
    SET 
      name  = COALESCE($1, name),
      email = COALESCE($2, email),
      phone = COALESCE($3, phone),
      role  = COALESCE($4, role)
    WHERE id = $5
    RETURNING id, name, email, phone, role
    `,
    [name, email, phone, role, id]
  );

  return result.rows[0];
};


//===========================================================================//
const deleteUsers = async (userId: string) => {
  const id = Number(userId);

  // 1️⃣ Check if user exists
  const userCheck = await pool.query(
    `SELECT * FROM users WHERE id = $1`,
    [id]
  );

  if (userCheck.rowCount === 0) {
    throw new Error("User not found");
  }

  // 2️⃣ Check if user has any active bookings
  const bookingCheck = await pool.query(
    `SELECT id FROM bookings WHERE customer_id = $1 AND status = 'active'`,
    [id]
  );

  if (bookingCheck.rowCount! > 0) {
    throw new Error("Cannot delete user. Active bookings exist.");
  }

  // 3️⃣ Delete user
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );

  return result.rows[0];
};

export const usersServices = {
  getAllUsers,
  updateUserService,
  deleteUsers,
};
