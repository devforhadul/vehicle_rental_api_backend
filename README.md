# 🚗 Vehicle Rental System

A simple backend API for managing vehicles, users, and bookings.

## Live Link: https://vehicle-rental-api-six.vercel.app

## 🛠️ Tech Stack

* Node.js + TypeScript
* Express.js
* PostgreSQL
* bcrypt (password hashing)
* JSON Web Token (JWT) authentication

## 🔐 Admin Credentials

```
Email: admin@example.com
Password: Admin123
```

## 🚀 How to Run

1. Install dependencies:

```bash
npm install
```

2. Setup `.env` file with your DB credentials and JWT secret.
3. Run migrations or create tables in PostgreSQL.
4. Start server:

```bash
npm run dev
```

5. Server runs on `http://localhost:5000` (default).

## 📁 Project Structure

* `auth/` - Signup, signin
* `users/` - Manage users
* `vehicles/` - Manage vehicles
* `bookings/` - Manage bookings
* `services/` - Database queries and business logic
* `routes/` - API routes

## 🌐 API Endpoints

### Auth

* `POST /api/v1/auth/signup` - Register user
* `POST /api/v1/auth/signin` - Login, get JWT

### Vehicles

* `POST /api/v1/vehicles` - Add vehicle (Admin only)
* `GET /api/v1/vehicles` - View all vehicles
* `GET /api/v1/vehicles/:vehicleId` - View vehicle
* `PUT /api/v1/vehicles/:vehicleId` - Update vehicle (Admin only)
* `DELETE /api/v1/vehicles/:vehicleId` - Delete vehicle (if no active bookings)

### Users

* `GET /api/v1/users` - View all users (Admin only)
* `PUT /api/v1/users/:userId` - Update user (Admin or own)
* `DELETE /api/v1/users/:userId` - Delete user (if no active bookings)

### Bookings

* `POST /api/v1/bookings` - Create booking
* `GET /api/v1/bookings` - View bookings (role-based)
* `PUT /api/v1/bookings/:bookingId` - Cancel/return booking (role-based)

## ⚡ Notes

* All protected routes require `Authorization: Bearer <token>` header.
* Admin can manage all users, vehicles, and bookings.
* Customers can manage only their own bookings.
