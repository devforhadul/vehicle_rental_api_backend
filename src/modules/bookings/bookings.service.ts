import { pool } from "../../config/db";
import { formatDate } from "../../utils/help";

const createBookingService = async (payload: any) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  const vehicleQuery = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [vehicle_id]
  );

  const vehicle = vehicleQuery.rows[0];
  if (!vehicle) throw new Error("Vehicle not found");

  if (vehicle.availability_status !== "available")
    throw new Error("Vehicle is not available");

  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);

  const diffDays = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (diffDays <= 0)
    throw new Error("rent_end_date must be later than rent_start_date");

  const total_price = diffDays * vehicle.daily_rent_price;

  // Insert
  const bookingQuery = await pool.query(
    `
      INSERT INTO bookings(
        customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status
      )
      VALUES($1, $2, $3, $4, $5, $6)
      RETURNING *
    `,
    [
      customer_id,
      vehicle_id,
      rent_start_date,
      rent_end_date,
      total_price,
      "active",
    ]
  );

  const booking = bookingQuery.rows[0];

  // Update status
  await pool.query(
    `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicle_id]
  );

  // Format dates (ALWAYS return YYYY-MM-DD)
  booking.rent_start_date = rent_start_date;
  booking.rent_end_date = rent_end_date;

  return {
    ...booking,
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      daily_rent_price: vehicle.daily_rent_price,
    },
  };
};

const getAllBookingsService = async (user: any) => {
  let query = "";
  let params: any[] = [];

  // Admin → all bookings
  if (user.role === "admin") {
    query = `
      SELECT 
        b.*,
        u.name AS customer_name,
        u.email AS customer_email,
        v.vehicle_name,
        v.registration_number
      FROM bookings b
      JOIN users u ON b.customer_id = u.id
      JOIN vehicles v ON b.vehicle_id = v.id
      ORDER BY b.id DESC
    `;
  }

  // Customer → only his own bookings
  else {
    query = `
      SELECT 
        b.*,
        v.vehicle_name,
        v.registration_number,
        v.type
      FROM bookings b
      JOIN vehicles v ON b.vehicle_id = v.id
      WHERE b.customer_id = $1
      ORDER BY b.id DESC
    `;
    params = [user.id];
  }

  const result = await pool.query(query, params);

  // Format output
  const data = result.rows.map((item) => ({
    ...item,
    rent_start_date: formatDate(item.rent_start_date),
    rent_end_date: formatDate(item.rent_end_date),

    // Admin view
    customer:
      user.role === "admin"
        ? {
            name: item.customer_name,
            email: item.customer_email,
          }
        : undefined,

    // Common vehicle section
    vehicle: {
      vehicle_name: item.vehicle_name,
      registration_number: item.registration_number,
      type: item.type,
    },
  }));

  return data;
};

export const bookingsService = {
  createBookingService,
  getAllBookingsService,
};
