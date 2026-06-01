const pool = require('../db/connection');

// Get all employees
exports.getAllEmployees = async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            'SELECT e.*, d.departmentName FROM EMPLOYEE e LEFT JOIN DEPARTMENT d ON e.departmentCode = d.departmentCode'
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

// Get employee by ID
exports.getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            'SELECT e.*, d.departmentName FROM EMPLOYEE e LEFT JOIN DEPARTMENT d ON e.departmentCode = d.departmentCode WHERE e.employeeNumber = ?',
            [id]
        );
        connection.release();
        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Employee not found'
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

// Create employee
exports.createEmployee = async (req, res) => {
    try {
        const { firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;
        
        if (!firstName || !lastName || !position || !gender || !hiredDate || !departmentCode) {
            return res.status(400).json({
                status: 'error',
                message: 'Missing required fields'
            });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO EMPLOYEE (firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode]
        );
        connection.release();

        res.status(201).json({
            status: 'success',
            message: 'Employee created successfully',
            employeeNumber: result.insertId
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Update employee
exports.updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode } = req.body;

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'UPDATE EMPLOYEE SET firstName = ?, lastName = ?, address = ?, position = ?, telephone = ?, gender = ?, hiredDate = ?, departmentCode = ? WHERE employeeNumber = ?',
            [firstName, lastName, address, position, telephone, gender, hiredDate, departmentCode, id]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Employee not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Employee updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Delete employee
exports.deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'DELETE FROM EMPLOYEE WHERE employeeNumber = ?',
            [id]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Employee not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Employee deleted successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};
