import { pool } from "../../config/db";
import { formatDate } from "../../utils/help";
import { BookingPayload } from "../../utils/types";

interface User {
  id: number;
  role: "admin" | "customer";
  email?: string;
}



const createBookingService = async (payload: BookingPayload) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  // 1️ Fetch vehicle
  const vehicleQuery = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [vehicle_id]
  );
  const vehicle = vehicleQuery.rows[0];
  if (!vehicle) throw new Error("Vehicle not found");
  if (vehicle.availability_status !== "available")
    throw new Error("Vehicle is not available");

  // 2️ Calculate total days & total price
  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  const diffDays = Math.ceil(
    (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays <= 0)
    throw new Error("rent_end_date must be later than rent_start_date");

  const total_price = diffDays * vehicle.daily_rent_price;

  // 3️ Insert booking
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

  // 4️ Update vehicle status
  await pool.query(
    `UPDATE vehicles SET availability_status = 'booked' WHERE id = $1`,
    [vehicle_id]
  );

  // 5️ Return booking with vehicle info
  return {
    ...booking,
    rent_start_date: rent_start_date,
    rent_end_date: rent_end_date,
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      daily_rent_price: vehicle.daily_rent_price,
    },
  };
};

const getAllBookingsService = async (user: User) => {
  const isAdmin = user.role === "admin";
  const params: any[] = [];
  let query = `
    SELECT 
      b.*,
      v.vehicle_name,
      v.registration_number,
      v.type
  `;

  if (isAdmin) {
    query += `,
      u.name AS customer_name,
      u.email AS customer_email
    FROM bookings b
    JOIN users u ON b.customer_id = u.id
    JOIN vehicles v ON b.vehicle_id = v.id
    ORDER BY b.id DESC
    `;
  } else {
    query += `
    FROM bookings b
    JOIN vehicles v ON b.vehicle_id = v.id
    WHERE b.customer_id = $1
    ORDER BY b.id DESC
    `;
    params.push(user.id);
  }

  const result = await pool.query(query, params);

  return result.rows.map((row) => {
    const booking: any = {
      id: row.id,
      customer_id: row.customer_id,
      vehicle_id: row.vehicle_id,
      rent_start_date: formatDate(row.rent_start_date),
      rent_end_date: formatDate(row.rent_end_date),
      total_price: row.total_price,
      status: row.status,
      vehicle: {
        vehicle_name: row.vehicle_name,
        registration_number: row.registration_number,
        type: row.type,
      },
    };

    if (isAdmin) {
      booking.customer = {
        name: row.customer_name,
        email: row.customer_email,
      };
    }

    return booking;
  });
};

const updateBookingsService = async (
  payload: Record<string, unknown>,
  id: string
) => {
  const { rent_start_date, rent_end_date, status, total_price } = payload;

  const fields: string[] = [];
  const values: any[] = [];

  if (rent_start_date) {
    fields.push(`rent_start_date=$${fields.length + 1}`);
    values.push(rent_start_date);
  }
  if (rent_end_date) {
    fields.push(`rent_end_date=$${fields.length + 1}`);
    values.push(rent_end_date);
  }
  if (status) {
    fields.push(`status=$${fields.length + 1}`);
    values.push(status);
  }
  if (total_price) {
    fields.push(`total_price=$${fields.length + 1}`);
    values.push(total_price);
  }

  if (fields.length === 0) throw new Error("No fields to update");

  values.push(id);

  const result = await pool.query(
    `UPDATE bookings SET ${fields.join(", ")} WHERE id=$${
      values.length
    } RETURNING *`,
    values
  );

  return result.rows[0];
};

export const bookingsService = {
  createBookingService,
  getAllBookingsService,
  updateBookingsService,
};
