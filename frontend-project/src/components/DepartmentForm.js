import React, { useState, useEffect } from 'react';

function DepartmentForm({ department, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    departmentCode: '',
    departmentName: ''
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (department) {
      setFormData({
        departmentCode: department.departmentCode || '',
        departmentName: department.departmentName || ''
      });
    }
  }, [department]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.departmentCode.trim()) newErrors.departmentCode = 'Department code is required';
    if (!formData.departmentName.trim()) newErrors.departmentName = 'Department name is required';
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

  const isEditing = department !== null;

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label>Department Code *</label>
          <input
            type="text"
            name="departmentCode"
            value={formData.departmentCode}
            onChange={handleChange}
            disabled={isEditing}
            placeholder="e.g., DEPT001"
          />
          {errors.departmentCode && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.departmentCode}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Department Name *</label>
          <input
            type="text"
            name="departmentName"
            value={formData.departmentName}
            onChange={handleChange}
            placeholder="e.g., Human Resources"
          />
          {errors.departmentName && <span style={{ color: '#e74c3c', fontSize: '12px' }}>{errors.departmentName}</span>}
        </div>
      </div>

      <div className="btn-group">
        <button type="submit" className="btn-success">
          {isEditing ? 'Update Department' : 'Add Department'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default DepartmentForm;
