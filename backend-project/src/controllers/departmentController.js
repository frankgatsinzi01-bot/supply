const pool = require('../db/connection');

// Get all departments
exports.getAllDepartments = async (req, res) => {
    try {
        const connection = await pool.getConnection();
        const [rows] = await connection.query('SELECT * FROM DEPARTMENT');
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

// Get department by code
exports.getDepartmentByCode = async (req, res) => {
    try {
        const { code } = req.params;
        const connection = await pool.getConnection();
        const [rows] = await connection.query(
            'SELECT * FROM DEPARTMENT WHERE departmentCode = ?',
            [code]
        );
        connection.release();
        if (rows.length === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Department not found'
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

// Create department
exports.createDepartment = async (req, res) => {
    try {
        const { departmentCode, departmentName } = req.body;
        
        if (!departmentCode || !departmentName) {
            return res.status(400).json({
                status: 'error',
                message: 'Missing required fields'
            });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'INSERT INTO DEPARTMENT (departmentCode, departmentName) VALUES (?, ?)',
            [departmentCode, departmentName]
        );
        connection.release();

        res.status(201).json({
            status: 'success',
            message: 'Department created successfully',
            departmentCode: departmentCode
        });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
                status: 'error',
                message: 'Department code or name already exists'
            });
        }
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Update department
exports.updateDepartment = async (req, res) => {
    try {
        const { code } = req.params;
        const { departmentName } = req.body;

        if (!departmentName) {
            return res.status(400).json({
                status: 'error',
                message: 'Department name is required'
            });
        }

        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'UPDATE DEPARTMENT SET departmentName = ? WHERE departmentCode = ?',
            [departmentName, code]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Department not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Department updated successfully'
        });
    } catch (error) {
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};

// Delete department
exports.deleteDepartment = async (req, res) => {
    try {
        const { code } = req.params;
        const connection = await pool.getConnection();
        const [result] = await connection.query(
            'DELETE FROM DEPARTMENT WHERE departmentCode = ?',
            [code]
        );
        connection.release();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: 'error',
                message: 'Department not found'
            });
        }

        res.json({
            status: 'success',
            message: 'Department deleted successfully'
        });
    } catch (error) {
        if (error.code === 'ER_ROW_IS_REFERENCED_BY_CONSTRAINT') {
            return res.status(400).json({
                status: 'error',
                message: 'Cannot delete department with employees'
            });
        }
        res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};
