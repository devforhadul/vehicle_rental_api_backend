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
const deleteUsers = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
  return result;
};

export const usersServices = {
  getAllUsers,
  updateUserService,
  deleteUsers,
};
