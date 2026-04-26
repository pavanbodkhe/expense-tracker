# Full-Stack Expense Tracker

A complete, production-ready Expense Tracker Web Application with clean architecture, scalable structure, and beautiful modern UI.

## Features

- **Authentication**: JWT-based user registration and login.
- **Dashboard**: Overview of total balance, income, expenses, and monthly budget.
- **Charts**: Interactive pie chart for expense distribution and bar chart for weekly spending trends.
- **Transactions**: Add, filter, search, and delete transactions.
- **Budgeting**: Set a monthly budget and get alerts if exceeded.
- **Responsive**: Mobile-first, clean UI using Tailwind CSS.
- **Security**: Password hashing, JWT auth, and API rate limiting.

## Tech Stack

- **Frontend**: React.js (Vite), Tailwind CSS, Recharts, Lucide-React
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)

## Project Structure

```
/
├── client/          # React frontend (Vite)
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── context/     # React Context for global state (Auth, Transactions)
│   │   ├── pages/       # Page components (Dashboard, Login, etc.)
│   │   └── index.css    # Tailwind entry point
├── server/          # Node.js backend
│   ├── config/      # DB connection
│   ├── controllers/ # API logic
│   ├── middleware/  # Auth and Error handling
│   ├── models/      # Mongoose schemas
│   └── routes/      # Express routes
├── .env.example     # Environment variables template
└── package.json     # Root package for concurrent execution
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI

### Installation

1. **Clone the repository** (if applicable) or navigate to the project directory.

2. **Install all dependencies**
   ```bash
   npm run install-all
   ```
   *This command installs dependencies for both the `client` and `server` directories concurrently.*

3. **Set up Environment Variables**
   Rename `.env.example` to `.env` in the root directory and update the variables:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/expense-tracker
   JWT_SECRET=your_super_secret_jwt_key
   NODE_ENV=development
   ```

4. **Run the Application (Development Mode)**
   ```bash
   npm run dev
   ```
   *This will start both the backend server (on port 5000) and the Vite frontend server (on port 3000) concurrently.*

5. Open your browser and go to `http://localhost:3000`.

## Deployment Guide (GitHub & Vercel/Render)

### 1. Push to GitHub
1. Initialize a git repository: `git init`
2. Add files: `git add .`
3. Commit: `git commit -m "Initial commit"`
4. Push to your GitHub repository.

### 2. Deploying Backend (e.g., to Render)
1. Go to [Render](https://render.com/) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Set the Root Directory to `server`.
4. Set the Build Command to `npm install`.
5. Set the Start Command to `npm start`.
6. Add all Environment Variables from your `.env` file (especially `MONGO_URI` and `JWT_SECRET`).

### 3. Deploying Frontend (e.g., to Vercel or Netlify)
1. Go to [Vercel](https://vercel.com/) and import your GitHub repository.
2. Set the Framework Preset to **Vite**.
3. Set the Root Directory to `client`.
4. Ensure the Build Command is `npm run build` and Output Directory is `dist`.
5. Add an Environment Variable for the API URL:
   - For Vite, prepend with `VITE_`: `VITE_API_URL=https://your-backend-url.onrender.com`
   *(Note: You will need to update the frontend Axios base URL to use `import.meta.env.VITE_API_URL` instead of the proxy in production).*

## API Documentation

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/me` | Get current user | Private |
| PUT | `/api/auth/budget` | Update user budget | Private |
| GET | `/api/transactions` | Get transactions (with filters) | Private |
| POST | `/api/transactions` | Add a transaction | Private |
| DELETE | `/api/transactions/:id` | Delete a transaction | Private |
| GET | `/api/transactions/summary`| Get balance summary | Private |

