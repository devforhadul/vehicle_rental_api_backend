import { Pool } from "pg";
import configEnv from ".";

export const pool = new Pool({
  connectionString: configEnv.connection_string,
});

const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
    id SERIAL PRIMARY KEY,
    name  VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(20) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    role VARCHAR(10) NOT NULL CHECK (role IN ('admin', 'customer'))
    )
    `);

  // await pool.query(`
  //   CREATE TABLE IF NOT EXISTS vehicles(
  //   id SERIAL PRIMARY KEY,
  //   vehicle_name VARCHAR(20) NOT NULL,
  //   type VARCHAR(10) NOT NULL CHECK (type IN ('car', 'bike', 'van', 'SUV')),
  //   registration_number VARCHER(15) NOT NULL UNIQUE,
  //   daily_rent_price NOT NULL,
  //   availability_status VARCHAR(10) NOT NULL CHECK (availability_status IN ('available', 'booked'))
  //   )
  //   `);

  // await pool.query(`
  //   CREATE TABLE IF NOT EXISTS Bookings(
  //   id SERIAL PRIMARY KEY,
  //   customer_id	INT REFERENCES users(id) ON DELETE CASCADE,
  //   vehicle_id INT REFERENCES vehicles(id) ON DELETE CASCADE,
  //   rent_start_date ,
  //   rent_end_date ,
  //   total_price ,
  //   status VARCHAR(10) NOT NULL CHECK (status IN ('active', 'cancelled', 'returned'))
  //   )
  //   `);
};

export default initDB;
