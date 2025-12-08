import { pool } from "../../config/db";

const createVehicle = async (payload: Record<string, unknown>) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status) VALUES($1, $2, $3, $4, $5) RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
    ]
  );
  return result;
};

const getAllVehicles = async () => {
  const result = await pool.query(`SELECT * FROM vehicles`);
  console.log(result);

  return result;
};

const getSingleVehicles = async (id: String) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);
  return result;
};

//========================================================//
const updateVehicles = async (payload: Record<string, unknown>, id: string) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;

  const result = await pool.query(
    `UPDATE vehicles
     SET
       vehicle_name = COALESCE($1, vehicle_name),
       type = COALESCE($2, type),
       registration_number = COALESCE($3, registration_number),
       daily_rent_price = COALESCE($4, daily_rent_price),
       availability_status = COALESCE($5, availability_status)
     WHERE id = $6
     RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
      id,
    ]
  );

  return result.rows[0];
};

//========================================================================//
const deleteVehicles = async (vehicleId: string) => {
  const id = Number(vehicleId);

  // Check if vehicle exists
  const vehicleCheck = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [id]
  );

  if (vehicleCheck.rowCount === 0) {
    throw new Error("Vehicle not found");
  }

  //  Check if any active bookings exist for this vehicle
  const bookingCheck = await pool.query(
    `SELECT id FROM bookings WHERE vehicle_id = $1 AND status = 'active'`,
    [id]
  );

  if (bookingCheck.rowCount! > 0) {
    throw new Error("Cannot delete vehicle. Active bookings exist.");
  }

  // 3 Delete vehicle
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [id]
  );

  return result.rows[0];
};

export const vehiclesService = {
  createVehicle,
  getAllVehicles,
  getSingleVehicles,
  updateVehicles,
  deleteVehicles,
};
