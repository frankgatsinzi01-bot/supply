-- EPMS Database Schema
-- Employee Payroll Management System

-- Create Database
CREATE DATABASE IF NOT EXISTS EPMS;
USE EPMS;

-- Table: DEPARTMENT
CREATE TABLE IF NOT EXISTS DEPARTMENT (
    departmentCode VARCHAR(50) PRIMARY KEY,
    departmentName VARCHAR(100) NOT NULL UNIQUE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Table: EMPLOYEE
CREATE TABLE IF NOT EXISTS EMPLOYEE (
    employeeNumber INT AUTO_INCREMENT PRIMARY KEY,
    firstName VARCHAR(100) NOT NULL,
    lastName VARCHAR(100) NOT NULL,
    address VARCHAR(255),
    position VARCHAR(100) NOT NULL,
    telephone VARCHAR(20),
    gender ENUM('M', 'F', 'Other') NOT NULL,
    hiredDate DATE NOT NULL,
    departmentCode VARCHAR(50) NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (departmentCode) REFERENCES DEPARTMENT(departmentCode) ON DELETE RESTRICT ON UPDATE CASCADE,
    INDEX idx_department (departmentCode),
    INDEX idx_firstName (firstName),
    INDEX idx_lastName (lastName)
);

-- Table: SALARY
CREATE TABLE IF NOT EXISTS SALARY (
    salaryId INT AUTO_INCREMENT PRIMARY KEY,
    employeeNumber INT NOT NULL,
    grossSalary DECIMAL(10, 2) NOT NULL,
    totalDeduction DECIMAL(10, 2) NOT NULL DEFAULT 0,
    netSalary DECIMAL(10, 2) NOT NULL,
    monthOfPayment VARCHAR(7) NOT NULL, -- Format: YYYY-MM
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employeeNumber) REFERENCES EMPLOYEE(employeeNumber) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_employee (employeeNumber),
    INDEX idx_monthOfPayment (monthOfPayment),
    UNIQUE KEY unique_emp_month (employeeNumber, monthOfPayment)
);

-- Sample Data Insertion (Optional)
-- INSERT INTO DEPARTMENT (departmentCode, departmentName) VALUES
-- ('DEPT001', 'Human Resources'),
-- ('DEPT002', 'Information Technology'),
-- ('DEPT003', 'Finance'),
-- ('DEPT004', 'Sales'),
-- ('DEPT005', 'Operations');

-- INSERT INTO EMPLOYEE (firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode) VALUES
-- ('John', 'Doe', '123 Main St', 'Manager', '555-0101', 'M', '2020-01-15', 'DEPT002'),
-- ('Jane', 'Smith', '456 Oak Ave', 'Developer', '555-0102', 'F', '2021-03-20', 'DEPT002'),
-- ('Robert', 'Brown', '789 Pine Ln', 'HR Specialist', '555-0103', 'M', '2019-06-10', 'DEPT001');

-- INSERT INTO SALARY (employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment) VALUES
-- (1, 5000.00, 500.00, 4500.00, '2026-05'),
-- (2, 4500.00, 450.00, 4050.00, '2026-05'),
-- (3, 4200.00, 420.00, 3780.00, '2026-05');
