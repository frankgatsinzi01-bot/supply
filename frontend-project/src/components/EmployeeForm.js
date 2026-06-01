import React, { useState, useEffect } from 'react';

function EmployeeForm({ employee, departments, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    position: '',
    telephone: '',
    gender: 'M',
    hiredDate: '',
    departmentCode: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        firstName: employee.firstName || '',
        lastName: employee.lastName || '',
        address: employee.address || '',
        position: employee.position || '',
        telephone: employee.telephone || '',
        gender: employee.gender || 'M',
        hiredDate: employee.hiredDate || '',
        departmentCode: employee.departmentCode || ''
      });
    }
  }, [employee]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.position.trim()) newErrors.position = 'Position is required';
    if (!formData.hiredDate) newErrors.hiredDate = 'Hired date is required';
    if (!formData.departmentCode) newErrors.departmentCode = 'Department is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>First Name *</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.firstName}</span>}
        </div>
        <div className="form-group">
          <label>Last Name *</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.lastName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Telephone</label>
          <input
            type="tel"
            name="telephone"
            value={formData.telephone}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Position *</label>
          <input
            type="text"
            name="position"
            value={formData.position}
            onChange={handleChange}
          />
          {errors.position && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.position}</span>}
        </div>
        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Hired Date *</label>
          <input
            type="date"
            name="hiredDate"
            value={formData.hiredDate}
            onChange={handleChange}
          />
          {errors.hiredDate && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.hiredDate}</span>}
        </div>
        <div className="form-group">
          <label>Department *</label>
          <select
            name="departmentCode"
            value={formData.departmentCode}
            onChange={handleChange}
          >
            <option value="">Select Department</option>
            {departments.map(dept => (
              <option key={dept.departmentCode} value={dept.departmentCode}>
                {dept.departmentName}
              </option>
            ))}
          </select>
          {errors.departmentCode && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.departmentCode}</span>}
        </div>
      </div>

      <div className="btn-group">
        <button type="submit" className="btn-success">
          {employee ? 'Update Employee' : 'Add Employee'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EmployeeForm;
