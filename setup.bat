@echo off
REM EPMS Quick Setup Script for Windows
REM This script sets up the EPMS project with necessary dependencies

echo.
echo ========================================
echo Employee Payroll Management System Setup
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed!
    echo Please download from https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

echo ✓ npm found:
npm --version

echo.
echo ========================================
echo Setting up Backend Project
echo ========================================
echo.

cd backend-project

if not exist "node_modules" (
    echo Installing backend dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install backend dependencies
        pause
        exit /b 1
    )
    echo ✓ Backend dependencies installed
) else (
    echo ✓ Backend dependencies already installed
)

if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo ✓ .env file created. Please update database credentials!
)

cd ..

echo.
echo ========================================
echo Setting up Frontend Project
echo ========================================
echo.

cd frontend-project

if not exist "node_modules" (
    echo Installing frontend dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install frontend dependencies
        pause
        exit /b 1
    )
    echo ✓ Frontend dependencies installed
) else (
    echo ✓ Frontend dependencies already installed
)

if not exist ".env" (
    echo Creating .env file from .env.example...
    copy .env.example .env
    echo ✓ .env file created
)

cd ..

echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo Next Steps:
echo 1. Update database credentials in backend-project\.env
echo 2. Create the database:
echo    mysql -u root -p < db.sql
echo 3. Start the backend:
echo    cd backend-project
echo    npm run dev
echo 4. In another terminal, start the frontend:
echo    cd frontend-project
echo    npm start
echo.
echo For detailed setup instructions, see SETUP_GUIDE.md
echo.
pause
