import React, { useState, useEffect } from 'react';
import { salaryAPI, employeeAPI } from '../services/api';
import SalaryForm from '../components/SalaryForm';

function SalaryPage() {
  const [salaries, setSalaries] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingSalary, setEditingSalary] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSalaries();
    fetchEmployees();
  }, []);

  const fetchSalaries = async () => {
    setLoading(true);
    try {
      const response = await salaryAPI.getAll();
      setSalaries(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch salaries');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchEmployees = async () => {
    try {
      const response = await employeeAPI.getAll();
      setEmployees(response.data.data);
    } catch (err) {
      console.error('Failed to fetch employees', err);
    }
  };

  const handleAddSalary = async (salaryData) => {
    try {
      await salaryAPI.create(salaryData);
      setSuccess('Salary record added successfully!');
      fetchSalaries();
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add salary record');
    }
  };

  const handleUpdateSalary = async (salaryData) => {
    try {
      await salaryAPI.update(editingSalary.salaryId, salaryData);
      setSuccess('Salary record updated successfully!');
      fetchSalaries();
      setEditingSalary(null);
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update salary record');
    }
  };

  const handleDeleteSalary = async (salaryId) => {
    if (window.confirm('Are you sure you want to delete this salary record?')) {
      try {
        await salaryAPI.delete(salaryId);
        setSuccess('Salary record deleted successfully!');
        fetchSalaries();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete salary record');
      }
    }
  };

  const handleEditSalary = (salary) => {
    setEditingSalary(salary);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingSalary(null);
  };

  const filteredSalaries = salaries.filter(sal =>
    (sal.firstName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (sal.lastName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (sal.monthOfPayment?.includes(searchTerm))
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Salary Management</h1>
        <button
          className="btn-primary"
          onClick={() => { setEditingSalary(null); setShowForm(true); }}
        >
          + Add Salary Record
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="card">
          <div className="card-header">
            <h2>{editingSalary ? 'Edit Salary Record' : 'Add New Salary Record'}</h2>
            <button className="close-btn" onClick={handleCloseForm}>×</button>
          </div>
          <SalaryForm
            salary={editingSalary}
            employees={employees}
            onSubmit={editingSalary ? handleUpdateSalary : handleAddSalary}
            onCancel={handleCloseForm}
          />
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2>Salary Records</h2>
          <input
            type="text"
            placeholder="Search by employee or month..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #bdc3c7' }}
          />
        </div>

        {loading ? (
          <p>Loading salary records...</p>
        ) : (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Salary ID</th>
                  <th>Employee</th>
                  <th>Position</th>
                  <th>Gross Salary</th>
                  <th>Deduction</th>
                  <th>Net Salary</th>
                  <th>Month</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredSalaries.length > 0 ? (
                  filteredSalaries.map(salary => (
                    <tr key={salary.salaryId}>
                      <td>{salary.salaryId}</td>
                      <td>{salary.firstName} {salary.lastName}</td>
                      <td>{salary.position}</td>
                      <td>${salary.grossSalary.toFixed(2)}</td>
                      <td>${salary.totalDeduction.toFixed(2)}</td>
                      <td><strong>${salary.netSalary.toFixed(2)}</strong></td>
                      <td>{salary.monthOfPayment}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-warning"
                            onClick={() => handleEditSalary(salary)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => handleDeleteSalary(salary.salaryId)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" style={{ textAlign: 'center' }}>No salary records found</td>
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

export default SalaryPage;
