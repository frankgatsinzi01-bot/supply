# EPMS - Quick Start Guide

## 🚀 Quick Installation (5 minutes)

### For Windows Users:

```bash
# 1. Run the setup script
setup.bat

# 2. Configure database in backend-project\.env
# Update DB_PASSWORD with your MySQL password

# 3. Create the database
mysql -u root -p < db.sql

# 4. Start backend (Terminal 1)
cd backend-project
npm run dev

# 5. Start frontend (Terminal 2)
cd frontend-project
npm start
```

### For Mac/Linux Users:

```bash
# 1. Run setup manually
chmod +x setup.sh
./setup.sh

# 2. Configure database in backend-project/.env
nano backend-project/.env

# 3. Create the database
mysql -u root -p < db.sql

# 4. Start backend (Terminal 1)
cd backend-project
npm run dev

# 5. Start frontend (Terminal 2)
cd frontend-project
npm start
```

## 📋 Manual Setup

### Backend Setup

```bash
cd backend-project
npm install
cp .env.example .env
# Edit .env with your database credentials
npm run dev
```

### Frontend Setup

```bash
cd frontend-project
npm install
npm start
```

### Database Setup

```bash
mysql -u root -p < db.sql
```

## ✅ Verify Installation

- Backend running? Visit: http://localhost:5000/api/health
- Frontend running? Visit: http://localhost:3000
- Both should be accessible without errors

## 📁 Project Files Overview

| File/Folder         | Purpose                                   |
| ------------------- | ----------------------------------------- |
| `db.sql`            | Database schema and initial setup         |
| `ERD.md`            | Entity Relationship Diagram documentation |
| `README.md`         | Complete project documentation            |
| `SETUP_GUIDE.md`    | Detailed setup instructions               |
| `backend-project/`  | Express.js backend API                    |
| `frontend-project/` | React.js frontend application             |
| `setup.bat`         | Automated setup for Windows               |

## 🎯 Main Features

✅ Employee Management  
✅ Department Management  
✅ Salary Management  
✅ Payroll Reports  
✅ Responsive Design  
✅ Real-time Search  
✅ Data Validation

## 🔍 Testing the Application

1. **Add Department**: Navigate to Departments → Add Department
2. **Add Employee**: Navigate to Employees → Add Employee
3. **Add Salary**: Navigate to Salaries → Add Salary Record
4. **View Reports**: Navigate to Reports → View analytics

## ⚠️ Common Issues & Solutions

| Issue                | Solution                               |
| -------------------- | -------------------------------------- |
| Port 5000 in use     | Change PORT in `.env`                  |
| MySQL not found      | Start MySQL service or install MySQL   |
| npm install fails    | Delete `node_modules` and try again    |
| API calls failing    | Ensure backend is running on port 5000 |
| Database not created | Run `mysql -u root -p < db.sql`        |

## 📞 Need Help?

1. Check `SETUP_GUIDE.md` for detailed troubleshooting
2. Review `README.md` for feature documentation
3. Check browser console (F12) for errors
4. Verify database connection in backend logs

## 🎓 Learning Path

1. **Day 1**: Set up project and create test data
2. **Day 2**: Explore features and understand API structure
3. **Day 3**: Customize and add new features
4. **Day 4**: Deploy and optimize

## 📊 Project Statistics

- **Backend Routes**: 15 API endpoints
- **Frontend Components**: 8 reusable components
- **Database Tables**: 3 tables with relationships
- **Responsive Breakpoints**: 4 (Mobile, Tablet, Desktop, Large Desktop)

## 🔐 Security Notes

- Keep `.env` file confidential (never commit to git)
- Update database password in `.env`
- Use HTTPS in production
- Validate all user inputs (already implemented)
- Use strong database passwords

## 🚀 Ready to Code?

Your EPMS is ready! Start with the backend and frontend servers running, then explore the application.

**Happy Coding!** 🎉

---

For comprehensive documentation, see:

- 📖 [README.md](README.md) - Full documentation
- 📋 [SETUP_GUIDE.md](SETUP_GUIDE.md) - Detailed setup
- 🗂️ [ERD.md](ERD.md) - Database schema

**Created**: June 1, 2026  
**Author**: GATSINZI FRANK
