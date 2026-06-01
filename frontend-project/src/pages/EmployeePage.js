import React, { useState, useEffect } from 'react';
import { employeeAPI, departmentAPI } from '../services/api';
import EmployeeForm from '../components/EmployeeForm';

function EmployeePage() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEmployees();
    fetchDepartments();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch employees');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDepartments = async () => {
    try {
      const response = await departmentAPI.getAll();
      setDepartments(response.data.data);
    } catch (err) {
      console.error('Failed to fetch departments', err);
    }
  };

  const handleAddEmployee = async (employeeData) => {
    try {
      await employeeAPI.create(employeeData);
      setSuccess('Employee added successfully!');
      fetchEmployees();
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    }
  };

  const handleUpdateEmployee = async (employeeData) => {
    try {
      await employeeAPI.update(editingEmployee.employeeNumber, employeeData);
      setSuccess('Employee updated successfully!');
      fetchEmployees();
      setEditingEmployee(null);
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update employee');
    }
  };

  const handleDeleteEmployee = async (employeeNumber) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await employeeAPI.delete(employeeNumber);
        setSuccess('Employee deleted successfully!');
        fetchEmployees();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete employee');
      }
    }
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingEmployee(null);
  };

  const filteredEmployees = employees.filter(emp =>
    emp.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Employee Management</h1>
        <button
          className="btn-primary"
          onClick={() => { setEditingEmployee(null); setShowForm(true); }}
        >
          + Add Employee
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="card">
          <div className="card-header">
            <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>
            <button className="close-btn" onClick={handleCloseForm}>×</button>
          </div>
          <EmployeeForm
            employee={editingEmployee}
            departments={departments}
            onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}
            onCancel={handleCloseForm}
          />
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2>Employee List</h2>
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #bdc3c7' }}
          />
        </div>

        {loading ? (
          <p>Loading employees...</p>
        ) : (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Employee Number</th>
                  <th>Name</th>
                  <th>Position</th>
                  <th>Department</th>
                  <th>Gender</th>
                  <th>Hired Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEmployees.length > 0 ? (
                  filteredEmployees.map(employee => (
                    <tr key={employee.employeeNumber}>
                      <td>{employee.employeeNumber}</td>
                      <td>{employee.firstName} {employee.lastName}</td>
                      <td>{employee.position}</td>
                      <td>{employee.departmentName}</td>
                      <td>{employee.gender}</td>
                      <td>{new Date(employee.hiredDate).toLocaleDateString()}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-warning"
                            onClick={() => handleEditEmployee(employee)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => handleDeleteEmployee(employee.employeeNumber)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" style={{ textAlign: 'center' }}>No employees found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default EmployeePage;
