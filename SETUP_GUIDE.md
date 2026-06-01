# EPMS - Complete Setup Guide

This guide provides step-by-step instructions to set up and run the Employee Payroll Management System.

## Prerequisites

Before you begin, ensure you have installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version` and `npm --version`

2. **MySQL Server**
   - Download from: https://www.mysql.com/downloads/
   - Ensure MySQL service is running

3. **Git** (optional, for version control)
   - Download from: https://git-scm.com/

4. **Text Editor or IDE**
   - VS Code: https://code.visualstudio.com/
   - Or any text editor of your choice

## Step 1: Database Setup

### 1.1 Start MySQL Server

```bash
# On Windows
net start MySQL80
# On macOS
brew services start mysql
# On Linux
sudo systemctl start mysql
```

### 1.2 Create Database

Open MySQL command line or MySQL Workbench and execute:

```bash
# Using MySQL command line
mysql -u root -p < db.sql
```

Or copy-paste the contents of `db.sql` in MySQL Workbench and execute.

### 1.3 Verify Database Creation

```bash
mysql -u root -p
# Then run:
SHOW DATABASES;
USE EPMS;
SHOW TABLES;
```

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```bash
cd backend-project
```

### 2.2 Install Dependencies

```bash
npm install
```

This will install:

- Express.js
- MySQL2
- CORS
- Body Parser
- Nodemon (dev dependency)
- dotenv

### 2.3 Configure Environment Variables

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Then edit `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=EPMS
PORT=5000
NODE_ENV=development
```

### 2.4 Start Backend Server

```bash
# Development mode with auto-reload
npm run dev

# Or production mode
npm start
```

You should see:

```
✓ EPMS Backend Server running on http://localhost:5000
✓ Health Check: http://localhost:5000/api/health
```

### 2.5 Test Backend

Open your browser and visit: `http://localhost:5000/api/health`

You should see a JSON response with status "success".

## Step 3: Frontend Setup

### 3.1 Open New Terminal/Command Prompt

### 3.2 Navigate to Frontend Directory

```bash
cd frontend-project
```

### 3.3 Install Dependencies

```bash
npm install
```

This will install:

- React
- React Router
- Axios
- React Scripts

### 3.4 Configure Environment Variables (Optional)

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Edit `.env` if needed:

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

### 3.5 Start Frontend Development Server

```bash
npm start
```

The application will automatically open in your browser at `http://localhost:3000`

## Step 4: Using the Application

### 4.1 Initial Setup

1. Navigate to **Departments** page
2. Click "+ Add Department"
3. Add sample departments:
   - Code: DEPT001, Name: Human Resources
   - Code: DEPT002, Name: Information Technology
   - Code: DEPT003, Name: Finance

### 4.2 Add Employees

1. Go to **Employees** page
2. Click "+ Add Employee"
3. Fill in employee details
4. Select a department
5. Click "Add Employee"

### 4.3 Manage Salaries

1. Go to **Salaries** page
2. Click "+ Add Salary Record"
3. Select an employee
4. Enter gross salary and deductions
5. Click "Add Salary Record"

### 4.4 View Reports

1. Go to **Reports** page
2. Select a month using the date picker
3. View various payroll analytics:
   - Total employees
   - Total departments
   - Total payroll
   - Average salary
   - Salary by department
   - Employee count by department

## Troubleshooting

### Backend Issues

**Problem**: Backend won't start

- Check if port 5000 is already in use: `lsof -i :5000`
- Change PORT in `.env` file
- Check database connection in `.env`

**Problem**: "EPMS database does not exist"

- Run the database setup commands again
- Check MySQL is running: `mysql -u root -p`
- Verify db.sql file exists

**Problem**: "connect ECONNREFUSED 127.0.0.1:3306"

- MySQL service is not running
- Start MySQL service: `net start MySQL80` (Windows)
- Check MySQL credentials in `.env`

### Frontend Issues

**Problem**: "Cannot GET /api/employees" or network errors

- Ensure backend is running on port 5000
- Check REACT_APP_API_BASE_URL in .env
- Open DevTools (F12) and check Network tab for errors

**Problem**: "Module not found" errors

- Delete `node_modules` folder and package-lock.json
- Run `npm install` again

**Problem**: Port 3000 already in use

- Kill the process: `lsof -i :3000` then `kill -9 <PID>`
- Or change port: `PORT=3001 npm start`

### Database Issues

**Problem**: Can't connect to MySQL

- Verify MySQL is running
- Check user credentials
- Try: `mysql -u root -p` and enter password

**Problem**: Database tables not showing

- Run db.sql again: `mysql -u root -p < db.sql`
- Or copy-paste db.sql content in MySQL Workbench

## Project Structure Summary

```
GATSINZI_FRANK_National_Practical_Exam_2026/
├── backend-project/
│   ├── src/
│   │   ├── server.js              # Main server file
│   │   ├── controllers/           # API logic
│   │   ├── routes/                # API routes
│   │   └── db/                    # Database connection
│   ├── package.json
│   ├── .env                       # Database config (not in git)
│   └── .env.example               # Template for .env
├── frontend-project/
│   ├── src/
│   │   ├── App.js                 # Main app component
│   │   ├── components/            # Reusable components
│   │   ├── pages/                 # Page components
│   │   └── services/              # API calls
│   ├── public/
│   │   └── index.html             # HTML entry point
│   ├── package.json
│   └── .env.example               # Template for .env
├── db.sql                         # Database schema
├── ERD.md                         # Database diagram
└── README.md                      # Project documentation
```

## Running Both Applications

### Terminal 1 - Backend

```bash
cd backend-project
npm run dev
```

### Terminal 2 - Frontend

```bash
cd frontend-project
npm start
```

Both applications are now running and connected!

## Development Tips

1. **Hot Reload**:
   - Backend: Auto-reloads with nodemon
   - Frontend: Auto-reloads on file save

2. **Browser DevTools**:
   - F12 to open DevTools
   - Network tab to debug API calls
   - Console tab for JavaScript errors

3. **Testing API Endpoints**:
   - Use Postman: https://www.postman.com/
   - Or use curl from command line

4. **Database Viewing**:
   - Use MySQL Workbench
   - Or MySQL CLI

## Deployment Notes

For production deployment:

1. Set `NODE_ENV=production` in backend `.env`
2. Build frontend: `npm run build`
3. Use a production database
4. Set secure database passwords
5. Use environment variables for all sensitive data
6. Consider using a reverse proxy (Nginx)
7. Use HTTPS in production

## Support & Help

- Check README.md for feature documentation
- Review API endpoints in README.md
- Check database schema in db.sql
- View ERD in ERD.md

## Next Steps

After successful setup:

1. Explore the application interface
2. Add test data
3. Generate reports
4. Customize styling in App.css
5. Add more features as needed

---

**Happy Coding! 🚀**

For any issues, ensure:

1. All prerequisites are installed
2. Database is created and running
3. Backend is running on port 5000
4. Frontend is running on port 3000
5. No port conflicts
