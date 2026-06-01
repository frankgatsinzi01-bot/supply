const pool = require('../db/connection');

// Get all salaries
exports.getAllSalaries = async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            `SELECT s.*, e.firstName, e.lastName, e.position 
             FROM SALARY s 
             LEFT JOIN EMPLOYEE e ON s.employeeNumber = e.employeeNumber`
        );
        connection.release();
        res.json({
            status: 'success',
            data: rows
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Get salary by ID
exports.getSalaryById = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            `SELECT s.*, e.firstName, e.lastName, e.position 
             FROM SALARY s 
             LEFT JOIN EMPLOYEE e ON s.employeeNumber = e.employeeNumber 
             WHERE s.salaryId = ?`,
            [id]
        );
        connection.release();
        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Salary record not found'
            });
        }
        res.json({
            status: 'success',
            data: rows[0]
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Get salary by employee
exports.getSalaryByEmployee = async (req, res) => {
    try {
        const { employeeNumber } = req.params;
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            `SELECT s.*, e.firstName, e.lastName, e.position 
             FROM SALARY s 
             LEFT JOIN EMPLOYEE e ON s.employeeNumber = e.employeeNumber 
             WHERE s.employeeNumber = ?`,
            [employeeNumber]
        );
        connection.release();
        res.json({
            status: 'success',
            data: rows
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Create salary record
exports.createSalary = async (req, res) => {
    try {
        const { employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment } = req.body;
        
        if (!employeeNumber || !grossSalary || !monthOfPayment) {
            return res.status(400).json({
                status: 'error',
                message: 'Missing required fields'
            });
        }

        // Validate netSalary = grossSalary - totalDeduction
        const calculatedNetSalary = grossSalary - (totalDeduction || 0);

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO SALARY (employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment) VALUES (?, ?, ?, ?, ?)',
            [employeeNumber, grossSalary, totalDeduction || 0, calculatedNetSalary, monthOfPayment]
        );
        connection.release();

        res.status(201).json({
            status: 'success',
            message: 'Salary record created successfully',
            salaryId: result.insertId
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                status: 'error',
                message: 'Salary record already exists for this employee and month'
            });
        }
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Update salary record
exports.updateSalary = async (req, res) => {
    try {
        const { id } = req.params;
        const { employeeNumber, grossSalary, totalDeduction, netSalary, monthOfPayment } = req.body;

        // Validate netSalary = grossSalary - totalDeduction
        const calculatedNetSalary = grossSalary - (totalDeduction || 0);

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'UPDATE SALARY SET employeeNumber = ?, grossSalary = ?, totalDeduction = ?, netSalary = ?, monthOfPayment = ? WHERE salaryId = ?',
            [employeeNumber, grossSalary, totalDeduction || 0, calculatedNetSalary, monthOfPayment, id]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Salary record not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Salary record updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Delete salary record
exports.deleteSalary = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'DELETE FROM SALARY WHERE salaryId = ?',
            [id]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Salary record not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Salary record deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};
