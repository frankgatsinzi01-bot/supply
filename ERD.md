# Employee Payroll Management System (EPMS) - Entity Relationship Diagram

## ER Diagram (ASCII Representation)

```
┌──────────────────────────┐
│     DEPARTMENT           │
├──────────────────────────┤
│ PK: departmentCode       │
│    departmentName        │
└──────────────────────────┘
         ▲
         │ 1
         │ (employs)
         │
         │ *
┌──────────────────────────┐
│     EMPLOYEE             │
├──────────────────────────┤
│ PK: employeeNumber       │
│    firstName             │
│    lastName              │
│    address               │
│    position              │
│    telephone             │
│    gender                │
│    hiredDate             │
│ FK: departmentCode       │
└──────────────────────────┘
         │
         │ 1
         │ (receives)
         │
         │ *
┌──────────────────────────┐
│     SALARY               │
├──────────────────────────┤
│ PK: salaryId             │
│    grossSalary           │
│    totalDeduction        │
│    netSalary             │
│    monthOfPayment        │
│ FK: employeeNumber       │
└──────────────────────────┘
```

## Entity Definitions

### 1. DEPARTMENT

- **Primary Key**: departmentCode
- **Attributes**:
  - departmentCode (CHAR/VARCHAR) - Unique identifier
  - departmentName (VARCHAR) - Name of the department

### 2. EMPLOYEE

- **Primary Key**: employeeNumber
- **Foreign Key**: departmentCode (references DEPARTMENT)
- **Attributes**:
  - employeeNumber (INT/AUTO_INCREMENT) - Unique identifier
  - firstName (VARCHAR) - Employee's first name
  - lastName (VARCHAR) - Employee's last name
  - address (VARCHAR) - Employee's address
  - position (VARCHAR) - Job position
  - telephone (VARCHAR) - Contact number
  - gender (CHAR/ENUM) - Employee's gender
  - hiredDate (DATE) - Date hired
  - departmentCode (FK) - Department where employee works

### 3. SALARY

- **Primary Key**: salaryId
- **Foreign Key**: employeeNumber (references EMPLOYEE)
- **Attributes**:
  - salaryId (INT/AUTO_INCREMENT) - Unique identifier
  - employeeNumber (FK) - Links to employee
  - grossSalary (DECIMAL) - Total salary before deductions
  - totalDeduction (DECIMAL) - Total deductions (taxes, insurance, etc.)
  - netSalary (DECIMAL) - Gross salary minus deductions
  - monthOfPayment (DATE/VARCHAR) - Month/year for which salary is paid

## Relationships

### 1. DEPARTMENT to EMPLOYEE (1:N)

- **Cardinality**: One Department can employ Many Employees
- **Type**: One-to-Many
- **Symbol**: 1 ────◇ ─────✱ (One to Many)
- **Notation**:
  - Single line from Department (1)
  - Multiple lines to Employee (N)

### 2. EMPLOYEE to SALARY (1:N)

- **Cardinality**: One Employee receives Multiple Salary records
- **Type**: One-to-Many
- **Symbol**: 1 ────◇ ─────✱ (One to Many)
- **Notation**:
  - Single line from Employee (1)
  - Multiple lines to Salary (N)

## Constraints

1. **Primary Key Constraints**: Each table has a primary key
2. **Foreign Key Constraints**:
   - EMPLOYEE.departmentCode references DEPARTMENT.departmentCode
   - SALARY.employeeNumber references EMPLOYEE.employeeNumber
3. **Data Integrity**:
   - Referential integrity maintained
   - ON DELETE CASCADE or ON DELETE RESTRICT for employee deletion
   - NOT NULL constraints on key attributes
4. **Domain Constraints**:
   - netSalary = grossSalary - totalDeduction
   - Gender: M/F or specific enum values
   - hiredDate cannot be in the future

## Database Design Notes

- The Salary table stores historical records for payroll tracking
- Each employee can have multiple salary records (monthly/yearly)
- Department structure is hierarchical (one department, many employees)
- The design follows 3rd Normal Form (3NF) to avoid redundancy
