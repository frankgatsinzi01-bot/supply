const express = require('express');
const router = express.Router();
const salaryController = require('../controllers/salaryController');

// Routes
router.get('/', salaryController.getAllSalaries);
router.get('/:id', salaryController.getSalaryById);
router.get('/employee/:employeeNumber', salaryController.getSalaryByEmployee);
router.post('/', salaryController.createSalary);
router.put('/:id', salaryController.updateSalary);
router.delete('/:id', salaryController.deleteSalary);

module.exports = router;
