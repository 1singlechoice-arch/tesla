# Tesla Website Clone – Educational Final Project

**Aptech Institute Student Project**  
This is a full-stack educational clone of the Tesla website. It is created strictly for learning purposes and is **not affiliated with Tesla, Inc.**

## Features

- Tesla-inspired premium dark UI with full-width hero sections
- User registration that stores:
  - Email
  - Password (hashed)
  - Mother’s phone number
  - Date of birth
  - User’s phone number
- Special investment account defined in `.env`
- Live $10,000 investment dashboard that grows in small increments (Bitcoin-style simulation)
- JWT authentication
- MongoDB storage

## Tech Stack

- **Frontend**: Next.js 14 (App Router) + React + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcrypt

## Project Structure

```
tesla-clone/
├── backend/
│   ├── models/User.js
│   ├── routes/auth.js
│   ├── routes/investment.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── app/
    │   ├── page.tsx          (Homepage)
    │   ├── login/page.tsx
    │   ├── register/page.tsx
    │   └── investment/page.tsx
    ├── components/Navbar.tsx
    └── package.json
```

## Setup Instructions

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy the environment file and edit it:

```bash
cp .env.example .env
```

Edit `.env` and fill in:

- `MONGODB_URI` – your MongoDB connection string (MongoDB Atlas recommended)
- `JWT_SECRET` – any long random string
- `INVESTMENT_EMAIL` – the email that unlocks the investment page
- `INVESTMENT_PASSWORD` – the password for the investment page

Start the backend:

```bash
npm run dev
```

The API will run on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on `http://localhost:3000`

## How to Test

1. **Normal User Registration**
   - Go to `http://localhost:3000/register`
   - Fill in all fields including mother’s phone number, date of birth, and your phone number
   - After registration you will be logged in

2. **Investment Dashboard**
   - Go to `http://localhost:3000/login`
   - Log in with the exact email and password you set in `INVESTMENT_EMAIL` and `INVESTMENT_PASSWORD` in the backend `.env`
   - You will be redirected to the Investment page
   - The balance starts at **$10,000** and updates every 3 seconds with small positive and negative changes (biased slightly upward)

## Notes

- The investment simulation runs in memory on the backend and resets when the server restarts.
- This project is for educational demonstration only.
- Make sure both frontend and backend are running at the same time.

## License

Educational use only – Aptech Institute Final Project.