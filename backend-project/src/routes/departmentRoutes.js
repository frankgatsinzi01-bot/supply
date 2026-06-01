const express = require('express');
const router = express.Router();
const departmentController = require('../controllers/departmentController');

// Routes
router.get('/', departmentController.getAllDepartments);
router.get('/:code', departmentController.getDepartmentByCode);
router.post('/', departmentController.createDepartment);
router.put('/:code', departmentController.updateDepartment);
router.delete('/:code', departmentController.deleteDepartment);

module.exports = router;
