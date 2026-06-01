# Employee Payroll Management System (EPMS)

A comprehensive full-stack web application for managing employee payroll, departments, and salary information.

## Project Structure

```
GATSINZI_FRANK_National_Practical_Exam_2026/
├── backend-project/          # Node.js Express backend
│   ├── src/
│   │   ├── server.js         # Express server entry point
│   │   ├── controllers/      # Business logic controllers
│   │   ├── routes/           # API endpoints
│   │   └── db/               # Database connection
│   ├── package.json
│   ├── .env                  # Environment variables
│   └── .gitignore
├── frontend-project/         # React.js frontend
│   ├── src/
│   │   ├── App.js            # Main App component
│   │   ├── App.css           # Responsive styling
│   │   ├── index.js          # React entry point
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   └── services/         # API services
│   ├── public/               # Static files
│   ├── package.json
│   └── .gitignore
├── db.sql                    # Database schema
├── ERD.md                    # Entity Relationship Diagram
└── README.md                 # This file
```

## Features

### Backend

- **Employee Management**: Create, read, update, delete employee records
- **Department Management**: Manage company departments
- **Salary Management**: Track employee salaries and deductions
- **RESTful API**: Clean API endpoints with proper error handling
- **Database**: MySQL-based database with proper relationships

### Frontend

- **Responsive UI**: Works on desktop, tablet, and mobile devices
- **Employee Management Interface**: Add, edit, delete, and search employees
- **Department Management Interface**: Manage company departments
- **Salary Management Interface**: Track and manage salary records
- **Reporting Dashboard**: View payroll reports and analytics
- **Real-time Search**: Filter employees and data in real-time
- **Navigation Menu**: Easy-to-use navigation bar with logout functionality

## Database Schema

### Tables

1. **DEPARTMENT**
   - departmentCode (PK)
   - departmentName
   - createdAt, updatedAt

2. **EMPLOYEE**
   - employeeNumber (PK)
   - firstName, lastName
   - address, position, telephone
   - gender, hiredDate
   - departmentCode (FK)
   - createdAt, updatedAt

3. **SALARY**
   - salaryId (PK)
   - employeeNumber (FK)
   - grossSalary, totalDeduction, netSalary
   - monthOfPayment
   - createdAt, updatedAt

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MySQL Database
- Git

### Backend Setup

1. Navigate to backend directory:

```bash
cd backend-project
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with database configuration:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=EPMS
PORT=5000
NODE_ENV=development
```

4. Create the database:

```bash
mysql -u root -p < ../db.sql
```

5. Start the backend server:

```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:

```bash
cd frontend-project
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file (optional):

```env
REACT_APP_API_BASE_URL=http://localhost:5000/api
```

4. Start the development server:

```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Employees

- `GET /api/employees` - Get all employees
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Departments

- `GET /api/departments` - Get all departments
- `GET /api/departments/:code` - Get department by code
- `POST /api/departments` - Create new department
- `PUT /api/departments/:code` - Update department
- `DELETE /api/departments/:code` - Delete department

### Salaries

- `GET /api/salaries` - Get all salary records
- `GET /api/salaries/:id` - Get salary by ID
- `GET /api/salaries/employee/:employeeNumber` - Get salaries by employee
- `POST /api/salaries` - Create new salary record
- `PUT /api/salaries/:id` - Update salary record
- `DELETE /api/salaries/:id` - Delete salary record

## Usage

### 1. Managing Departments

- Navigate to the "Departments" page
- Click "+ Add Department" to create a new department
- Enter department code and name
- View, edit, or delete departments from the list

### 2. Managing Employees

- Navigate to the "Employees" page
- Click "+ Add Employee" to create a new employee
- Fill in employee details (required fields marked with \*)
- Search employees by name or position
- Edit or delete employee records

### 3. Managing Salaries

- Navigate to the "Salaries" page
- Click "+ Add Salary Record" to create a new salary entry
- Select employee and enter gross salary and deductions
- Net salary is automatically calculated
- View or delete salary records

### 4. Viewing Reports

- Navigate to the "Reports" page
- Select a specific month to view payroll data
- View summary cards showing:
  - Total employees
  - Total departments
  - Total payroll
  - Average salary
- Analyze salary distribution by department
- View employee count by department
- Print reports using the print button

## Technologies Used

### Backend

- **Express.js** - Web framework
- **MySQL2** - Database driver
- **Node.js** - Runtime environment
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment configuration

### Frontend

- **React.js** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **CSS3** - Responsive styling

## Responsive Design

The application is fully responsive with breakpoints for:

- Desktop (1200px and above)
- Tablet (768px to 1199px)
- Mobile (480px to 767px)
- Small Mobile (below 480px)

## Security Considerations

- Environment variables for sensitive data
- Input validation on forms
- SQL query parameterization to prevent SQL injection
- CORS configuration for secure cross-origin requests
- Proper error handling without exposing sensitive information

## Future Enhancements

- User authentication and authorization
- Role-based access control
- Advanced filtering and sorting options
- Export data to Excel/PDF
- Email notifications
- Audit logging
- Performance optimizations
- Unit and integration tests

## Troubleshooting

### Backend Connection Issues

- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database exists: `SHOW DATABASES;`

### Frontend not connecting to Backend

- Ensure backend is running on port 5000
- Check network tab in browser DevTools
- Verify CORS settings in backend

### Port Already in Use

- Backend (5000): `lsof -i :5000` and kill process
- Frontend (3000): `lsof -i :3000` and kill process

## Author

**GATSINZI FRANK**  
National Practical Exam 2026

## License

This project is for educational purposes.

## Support

For issues or questions, please contact the development team.

---

**Last Updated**: June 1, 2026
