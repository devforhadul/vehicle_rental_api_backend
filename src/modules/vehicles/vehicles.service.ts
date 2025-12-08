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
     SET vehicle_name=$1, type=$2, registration_number=$3, daily_rent_price=$4, availability_status=$5  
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
const deleteVehicles = async (id: string) => {
  const vehicleCheck = await pool.query(
    `SELECT availability_status FROM vehicles WHERE id = $1`,
    [id]
  );

  if (vehicleCheck.rowCount === 0) {
    throw new Error("Vehicle not found");
  }

  if (vehicleCheck.rows[0].availability_status !== "active") {
    throw new Error("Only active vehicles can be deleted");
  }

  const result = await pool.query(`DELETE FROM vehicles WHERE id = $1`, [id]);

  return result.rows[0];
};

export const vehiclesService = {
  createVehicle,
  getAllVehicles,
  getSingleVehicles,
  updateVehicles,
  deleteVehicles,
};
