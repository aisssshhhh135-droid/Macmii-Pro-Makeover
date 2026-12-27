# Macmii Pro Makeover

A full-stack MERN application for a professional makeup and bridal makeover service business. Customers can explore services, register, log in, and book appointments. Administrators can manage services and handle customer bookings.

## Features

### Customer
- User registration and login.
- Browse available makeover services.
- View service prices and durations.
- Book appointments.
- View booking history.
- Cancel eligible appointments.

### Administrator
- Secure admin login.
- View customer appointments.
- Confirm, reject, and complete appointments.
- Add, edit, and deactivate services.
- Manage service pricing and details.

### Security
- Password hashing using bcrypt.
- JWT-based authentication.
- Role-based authorization.
- Protected backend API routes.
- Login and registration rate limiting.
- Environment variables for sensitive configuration.
- Appointment conflict prevention.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- express-rate-limit

## Project Structure

```text
Macmii-Pro-Makeover/
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── services/
│       └── styles/
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── utils/
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js
- npm
- MongoDB connection string

### 1. Clone the repository

```bash
git clone https://github.com/aisssshhhh135-droid/Macmii-Pro-Makeover.git
cd Macmii-Pro-Makeover
```

### 2. Set up the backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory using `.env.example` as a template.

Configure your own MongoDB connection string, JWT secret, and administrator credentials.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Set up the frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register customer |
| POST | `/api/auth/login` | User login |
| GET | `/api/auth/profile` | Get user profile |
| GET | `/api/auth/admin-profile` | Admin profile |
| GET | `/api/services` | List active services |
| POST | `/api/services` | Create service (Admin) |
| PUT | `/api/services/:id` | Update service (Admin) |
| DELETE | `/api/services/:id` | Deactivate service (Admin) |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments/my` | View customer bookings |
| PATCH | `/api/appointments