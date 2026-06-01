import React, { useState, useEffect } from 'react';

function SalaryForm({ salary, employees, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    employeeNumber: '',
    grossSalary: '',
    totalDeduction: '',
    netSalary: '',
    monthOfPayment: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (salary) {
      setFormData({
        employeeNumber: salary.employeeNumber || '',
        grossSalary: salary.grossSalary || '',
        totalDeduction: salary.totalDeduction || '',
        netSalary: salary.netSalary || '',
        monthOfPayment: salary.monthOfPayment || ''
      });
    }
  }, [salary]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.employeeNumber) newErrors.employeeNumber = 'Employee is required';
    if (!formData.grossSalary || formData.grossSalary <= 0) newErrors.grossSalary = 'Valid gross salary is required';
    if (formData.totalDeduction < 0) newErrors.totalDeduction = 'Deduction cannot be negative';
    if (!formData.monthOfPayment) newErrors.monthOfPayment = 'Month of payment is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let newValue = value;

    // Update deduction and automatically calculate net salary
    if (name === 'grossSalary' || name === 'totalDeduction') {
      newValue = parseFloat(value) || 0;
    }

    setFormData(prev => {
      const updated = { ...prev, [name]: newValue };

      // Auto-calculate net salary
      if (name === 'grossSalary' || name === 'totalDeduction') {
        const gross = parseFloat(updated.grossSalary) || 0;
        const deduction = parseFloat(updated.totalDeduction) || 0;
        updated.netSalary = (gross - deduction).toFixed(2);
      }

      return updated;
    });

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit({
        employeeNumber: parseInt(formData.employeeNumber),
        grossSalary: parseFloat(formData.grossSalary),
        totalDeduction: parseFloat(formData.totalDeduction) || 0,
        netSalary: parseFloat(formData.netSalary),
        monthOfPayment: formData.monthOfPayment
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Employee *</label>
          <select
            name="employeeNumber"
            value={formData.employeeNumber}
            onChange={handleChange}
            disabled={salary !== null}
          >
            <option value="">Select Employee</option>
            {employees.map(emp => (
              <option key={emp.employeeNumber} value={emp.employeeNumber}>
                {emp.firstName} {emp.lastName} - {emp.position}
              </option>
            ))}
          </select>
          {errors.employeeNumber && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.employeeNumber}</span>}
        </div>
        <div className="form-group">
          <label>Month of Payment *</label>
          <input
            type="month"
            name="monthOfPayment"
            value={formData.monthOfPayment}
            onChange={handleChange}
          />
          {errors.monthOfPayment && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.monthOfPayment}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Gross Salary *</label>
          <input
            type="number"
            name="grossSalary"
            value={formData.grossSalary}
            onChange={handleChange}
            step="0.01"
            placeholder="0.00"
          />
          {errors.grossSalary && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.grossSalary}</span>}
        </div>
        <div className="form-group">
          <label>Total Deduction</label>
          <input
            type="number"
            name="totalDeduction"
            value={formData.totalDeduction}
            onChange={handleChange}
            step="0.01"
            placeholder="0.00"
          />
          {errors.totalDeduction && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.totalDeduction}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Net Salary</label>
          <input
            type="number"
            name="netSalary"
            value={formData.netSalary}
            readOnly
            step="0.01"
            placeholder="0.00"
            style={{ backgroundColor: '#ecf0f1', cursor: 'not-allowed' }}
          />
          <small style={{ color: '#7f8c8d' }}>Automatically calculated: Gross - Deduction</small>
        </div>
      </div>

      <div className="btn-group">
        <button type="submit" className="btn-success">
          {salary ? 'Update Salary Record' : 'Add Salary Record'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default SalaryForm;
