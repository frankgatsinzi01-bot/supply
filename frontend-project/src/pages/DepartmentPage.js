import React, { useState, useEffect } from 'react';
import { departmentAPI } from '../services/api';
import DepartmentForm from '../components/DepartmentForm';

function DepartmentPage() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const response = await departmentAPI.getAll();
      setDepartments(response.data.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch departments');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async (departmentData) => {
    try {
      await departmentAPI.create(departmentData);
      setSuccess('Department added successfully!');
      fetchDepartments();
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add department');
    }
  };

  const handleUpdateDepartment = async (departmentData) => {
    try {
      await departmentAPI.update(editingDepartment.departmentCode, departmentData);
      setSuccess('Department updated successfully!');
      fetchDepartments();
      setEditingDepartment(null);
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update department');
    }
  };

  const handleDeleteDepartment = async (code) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await departmentAPI.delete(code);
        setSuccess('Department deleted successfully!');
        fetchDepartments();
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete department');
      }
    }
  };

  const handleEditDepartment = (department) => {
    setEditingDepartment(department);
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingDepartment(null);
  };

  const filteredDepartments = departments.filter(dept =>
    dept.departmentCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.departmentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Department Management</h1>
        <button
          className="btn-primary"
          onClick={() => { setEditingDepartment(null); setShowForm(true); }}
        >
          + Add Department
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <div className="card">
          <div className="card-header">
            <h2>{editingDepartment ? 'Edit Department' : 'Add New Department'}</h2>
            <button className="close-btn" onClick={handleCloseForm}>×</button>
          </div>
          <DepartmentForm
            department={editingDepartment}
            onSubmit={editingDepartment ? handleUpdateDepartment : handleAddDepartment}
            onCancel={handleCloseForm}
          />
        </div>
      )}

      <div className="card">
        <div className="card-header">
          <h2>Department List</h2>
          <input
            type="text"
            placeholder="Search departments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #bdc3c7' }}
          />
        </div>

        {loading ? (
          <p>Loading departments...</p>
        ) : (
          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Department Code</th>
                  <th>Department Name</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDepartments.length > 0 ? (
                  filteredDepartments.map(department => (
                    <tr key={department.departmentCode}>
                      <td>{department.departmentCode}</td>
                      <td>{department.departmentName}</td>
                      <td>
                        <div className="action-buttons">
                          <button
                            className="btn-warning"
                            onClick={() => handleEditDepartment(department)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn-danger"
                            onClick={() => handleDeleteDepartment(department.departmentCode)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="3" style={{ textAlign: 'center' }}>No departments found</td>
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

export default DepartmentPage;
