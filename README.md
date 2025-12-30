# Movie Streaming Platform - Database Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [SQL Server & SSMS Installation](#sql-server--ssms-installation)
3. [Database Setup](#database-setup)
4. [Backend Configuration](#backend-configuration)
5. [Git Setup & Clone on Another System](#git-setup--clone-on-another-system)
6. [Troubleshooting](#troubleshooting)
7. [API Documentation](#api-documentation)
8. [Frontend (React) Setup and Run](#frontend-react-setup-and-run)

---

## 🔧 Prerequisites

### Required Software
- **SQL Server 2019/2022** (Express, Developer, or Standard Edition)
- **SQL Server Management Studio (SSMS)** - Latest version
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

---

## 📦 SQL Server & SSMS Installation

### Step 1: Install SQL Server

1. **Download SQL Server Express** (Free):
   - Go to: https://www.microsoft.com/en-us/sql-server/sql-server-downloads
   - Choose **Express** edition (free for development)

2. **Run the installer**:
   - Select **Basic** installation type
   - Accept the license terms
   - Choose installation location
   - Click **Install**

3. **Note the connection string** shown after installation:
   ```
   Server=localhost\SQLEXPRESS
   ```

4. **Important Settings to Remember**:
   - Server Name: `localhost\SQLEXPRESS` or `localhost` (for default instance)
   - Authentication: Windows Authentication (default) or SQL Server Authentication

### Step 2: Install SQL Server Management Studio (SSMS)

1. **Download SSMS**:
   - Go to: https://learn.microsoft.com/en-us/sql/ssms/download-sql-server-management-studio-ssms
   - Click **Download SSMS**

2. **Install SSMS**:
   - Run the downloaded installer
   - Follow the installation wizard
   - Restart computer if prompted

### Step 3: Configure SQL Server for Remote Connections (Optional)

If you need to connect from another machine:

1. Open **SQL Server Configuration Manager**
2. Expand **SQL Server Network Configuration**
3. Click **Protocols for SQLEXPRESS**
4. Enable **TCP/IP**
5. Right-click **TCP/IP** → **Properties** → **IP Addresses** tab
6. Set **TCP Port** to `1433` for all IPs
7. Restart SQL Server service

---

## 🗄️ Database Setup

### Step 1: Connect to SQL Server via SSMS

1. Open **SQL Server Management Studio**
2. In the **Connect to Server** dialog:
   - **Server type**: Database Engine
   - **Server name**: `localhost\SQLEXPRESS` or `localhost`
   - **Authentication**: Windows Authentication (recommended)
3. Click **Connect**

### Step 2: Create the Database and Schema

1. In SSMS, click **New Query** button
2. Open the file `database/schema.sql`
3. Copy and paste the entire content into the query window
4. Click **Execute** (or press F5)
5. You should see: `Database schema created successfully!`

### Step 3: Insert Sample Data

1. Click **New Query** again
2. Open the file `database/seed-data.sql`
3. Copy and paste the entire content into the query window
4. Click **Execute** (or press F5)
5. You should see: `Sample data inserted successfully!`

### Step 4: Verify Database Setup

Run these queries to verify:

```sql
USE MovieStreamingDB;

-- Check tables created
SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_TYPE = 'BASE TABLE';

-- Check movies count
SELECT COUNT(*) AS TotalMovies FROM Movies;

-- Check users count
SELECT COUNT(*) AS TotalUsers FROM Users;

-- Test stored procedure
EXEC sp_GetMovieDetails @MovieID = 1;
```

---

## ⚙️ Backend Configuration

### Step 1: Navigate to Backend Directory

```powershell
cd backend
```

### Step 2: Install Dependencies

```powershell
npm install
```

### Step 3: Configure Environment Variables

1. Copy the example environment file:
```powershell
copy .env.example .env
```

2. Edit `.env` file with your settings:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# SQL Server Connection - Windows Authentication
DB_SERVER=localhost\SQLEXPRESS
DB_DATABASE=MovieStreamingDB
DB_TRUSTED_CONNECTION=true
DB_PORT=1433
DB_ENCRYPT=false
DB_TRUST_SERVER_CERTIFICATE=true

# JWT Configuration
JWT_SECRET=your_super_secret_key_here_change_this
JWT_EXPIRES_IN=7d

# CORS
CORS_ORIGIN=http://localhost:3000
```

#### For SQL Server Authentication (instead of Windows Auth):

```env
DB_SERVER=localhost\SQLEXPRESS
DB_DATABASE=MovieStreamingDB
DB_USER=your_sql_username
DB_PASSWORD=your_sql_password
DB_TRUSTED_CONNECTION=false
```

### Step 4: Enable SQL Server Authentication (if needed)

If you want to use SQL Server Authentication:

1. In SSMS, right-click your server → **Properties**
2. Go to **Security** page
3. Select **SQL Server and Windows Authentication mode**
4. Click **OK**
5. Restart SQL Server service

Create a SQL login:
```sql
USE master;
CREATE LOGIN MovieAppUser WITH PASSWORD = 'YourStrongPassword123!';
USE MovieStreamingDB;
CREATE USER MovieAppUser FOR LOGIN MovieAppUser;
ALTER ROLE db_owner ADD MEMBER MovieAppUser;
```

### Step 5: Start the Backend Server

```powershell
# Development mode with auto-reload
npm run dev

# OR Production mode
npm start
```

You should see:
```
Connecting to SQL Server...
✅ Connected to SQL Server successfully!
✅ Database connection test passed!
🚀 Server is running on http://localhost:5000
```

### Step 6: Test the API

Open browser or use curl:
```
http://localhost:5000/api/health
http://localhost:5000/api/movies
http://localhost:5000/api/movies/featured
```

---

## 🔄 Git Setup & Clone on Another System

### Initial Setup (First System)

1. **Initialize Git Repository**:
```powershell
git init
```

2. **Create `.gitignore`** file (already created):
```
node_modules/
.env
*.log
```

3. **Add and Commit**:
```powershell
git add .
git commit -m "Initial commit - Movie Streaming Platform"
```

4. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Create a new repository
   - Don't initialize with README

5. **Push to GitHub**:
```powershell
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Clone on Another System

1. **Install Prerequisites** (same as above):
   - SQL Server Express
   - SSMS
   - Node.js
   - Git

2. **Clone the Repository**:
```powershell
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

3. **Set Up Database**:
   - Open SSMS
   - Connect to local SQL Server
   - Run `database/schema.sql`
   - Run `database/seed-data.sql`

4. **Configure Backend**:
```powershell
cd backend
npm install
copy .env.example .env
# Edit .env with local SQL Server settings
```

5. **Start the Server**:
```powershell
npm run dev
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. "Cannot connect to SQL Server"
- Ensure SQL Server service is running:
  ```powershell
  Get-Service -Name "MSSQL*"
  ```
- Check if named instance is correct (`localhost\SQLEXPRESS` vs `localhost`)
- Verify TCP/IP is enabled in SQL Server Configuration Manager

#### 2. "Login failed for user"
- Check if SQL Server Authentication is enabled
- Verify username and password in `.env`
- Ensure the user has permissions on the database

#### 3. "ECONNREFUSED" error
- SQL Server might not be running
- Wrong port number (default is 1433)
- Firewall blocking the connection

#### 4. "Cannot find module 'mssql'"
- Run `npm install` in the backend directory

#### 5. Windows Authentication not working
- Make sure you're using the correct driver
- Try using SQL Server Authentication instead

### Check SQL Server Status

```powershell
# Check if SQL Server is running
Get-Service -Name "MSSQL*"

# Start SQL Server if stopped
Start-Service -Name "MSSQL`$SQLEXPRESS"
```

### Test Database Connection Manually

```sql
-- In SSMS, run:
SELECT @@SERVERNAME AS ServerName, @@VERSION AS Version;
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### Health Check
```
GET /api/health
```

#### Movies
```
GET /api/movies              - Get all movies (paginated)
GET /api/movies/featured     - Get featured movies
GET /api/movies/search       - Search movies
GET /api/movies/:id          - Get movie details
GET /api/movies/:id/reviews  - Get movie reviews
GET /api/movies/genre/:id    - Get movies by genre
```

#### Authentication
```
POST /api/auth/register      - Register new user
POST /api/auth/login         - Login user
POST /api/auth/change-password - Change password
```

#### Users (Protected - requires JWT token)
```
GET /api/users/profile       - Get user profile
GET /api/users/subscription  - Get subscription status
GET /api/users/favorites     - Get user favorites
POST /api/users/favorites/:id - Add to favorites
DELETE /api/users/favorites/:id - Remove from favorites
GET /api/users/history       - Get watch history
POST /api/users/history      - Update watch history
```

### Authentication Header
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 📁 Project Structure

```
movie-streaming-platform/
├── database/
│   ├── schema.sql           # Database schema
│   └── seed-data.sql        # Sample data
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js  # SQL Server connection
│   │   ├── routes/
│   │   │   ├── movies.js    # Movie endpoints
│   │   │   ├── users.js     # User endpoints
│   │   │   └── auth.js      # Auth endpoints
│   │   ├── middleware/
│   │   │   └── auth.js      # JWT middleware
│   │   └── server.js        # Express server
│   ├── .env.example         # Environment template
│   └── package.json         # Dependencies
├── frontend/                 # React frontend (your existing code)
├── .gitignore
└── README.md                 # This file
```

---

## 🎬 Database Schema Overview

### Tables
- **Users** - User accounts and profiles
- **SubscriptionPlans** - Available subscription tiers
- **Subscriptions** - User subscription records
- **Movies** - Movie information
- **Directors** - Director information
- **Actors** - Actor information
- **Genres** - Movie genres
- **MovieGenres** - Movie-genre relationships
- **MovieActors** - Movie-actor relationships
- **WatchHistory** - User viewing history
- **Reviews** - User movie reviews
- **Favorites** - User favorite movies

### Stored Procedures
- `sp_GetMovieDetails` - Get complete movie info
- `sp_SearchMovies` - Search with filters
- `sp_GetUserWatchHistory` - Get user's watch history
- `sp_UpdateMovieRating` - Recalculate movie rating

---

## 📞 Support

If you encounter any issues:
1. Check the [Troubleshooting](#troubleshooting) section
2. Verify all prerequisites are installed
3. Ensure SQL Server is running
4. Check `.env` configuration matches your SQL Server setup

Happy Streaming! 🎬

---

## Frontend (React) Setup and Run

This project includes a Vite + React frontend in the `frontend/` folder. The frontend is designed to integrate with the backend API (`/api`) and mimic a Hulu-like dark UI.

Prerequisites:
- Node.js (v18+ recommended)
- NPM (comes with Node.js)

Quick start (first machine where you set up the database and backend):

```powershell
cd frontend
npm install
# Optional: set an explicit backend URL in .env (Vite uses VITE_API_URL). If you want to use proxied /api, no additional config is required.
# Example .env:
# VITE_API_URL=http://localhost:5000/api

npm run dev
```

The frontend dev server runs on `http://localhost:3000` by default. It proxies `/api` requests to `http://localhost:5000` (backend) as configured in `vite.config.js`.

How to push and run on another system (with SSMS / SQL Server configured):

1. Push your repository to GitHub if you haven't already:

```powershell
# from repository root
git add .
git commit -m "Add frontend and backend"
git push -u origin main
```

2. On the other system, clone the repo and set up the database using SSMS:

```powershell
git clone https://github.com/YOUR_USERNAME/YOUR_REPO.git
cd YOUR_REPO
```

In SSMS (on the target machine):
- Open `database/schema.sql` and execute it to create `MovieStreamingDB` and all tables/procedures.
- Open `database/seed-data.sql` and execute it to populate sample data.

3. Start the backend on the target machine:

```powershell
cd backend
npm install
copy .env.example .env
# edit .env to match the local SQL Server settings. For example using Windows Authentication with a named instance:
# DB_SERVER=localhost\SQLEXPRESS
# DB_DATABASE=MovieStreamingDB
# DB_TRUSTED_CONNECTION=true
npm run dev
```

Confirm backend health:
```
http://localhost:5000/api/health
```

4. Start the frontend on the target machine:

```powershell
cd frontend
npm install
# optionally set VITE_API_URL in .env to your backend URL
npm run dev
```

Open `http://localhost:3000` and you should see StreamFlix (Hulu-like UI) connected to the local backend and SQL Server data.

Notes & troubleshooting:
- If using SQL Server Authentication, enable it in SSMS server properties and create a SQL login for the app (see backend README sections).
- If the frontend shows no movies, confirm `backend` is running and that database setup scripts executed successfully in SSMS.
