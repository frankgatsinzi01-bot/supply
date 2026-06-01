import React, { useState, useEffect, useCallback } from 'react';
import { employeeAPI, departmentAPI, salaryAPI } from '../services/api';

function ReportsPage() {
  const [reportData, setReportData] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    averageSalary: 0,
    totalPayroll: 0
  });
  const [salaryByDepartment, setSalaryByDepartment] = useState([]);
  const [employeeCount, setEmployeeCount] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));

  const fetchReportData = useCallback(async () => {
    setLoading(true);
    try {
      const [empRes, deptRes, salRes] = await Promise.all([
        employeeAPI.getAll(),
        departmentAPI.getAll(),
        salaryAPI.getAll()
      ]);

      const employees = empRes.data.data;
      const departments = deptRes.data.data;
      const salaries = salRes.data.data;

      // Filter salaries by selected month
      const monthSalaries = salaries.filter(sal => sal.monthOfPayment === selectedMonth);

      // Calculate report data
      const totalEmployees = employees.length;
      const totalDepartments = departments.length;
      const totalPayroll = monthSalaries.reduce((sum, sal) => sum + (sal.netSalary || 0), 0);
      const averageSalary = monthSalaries.length > 0 ? totalPayroll / monthSalaries.length : 0;

      setReportData({
        totalEmployees,
        totalDepartments,
        averageSalary,
        totalPayroll
      });

      // Salary by department
      const byDept = departments.map(dept => {
        const deptEmployees = employees.filter(emp => emp.departmentCode === dept.departmentCode);
        const deptSalaries = monthSalaries.filter(sal =>
          deptEmployees.some(emp => emp.employeeNumber === sal.employeeNumber)
        );
        return {
          departmentName: dept.departmentName,
          totalSalary: deptSalaries.reduce((sum, sal) => sum + (sal.netSalary || 0), 0),
          employeeCount: deptEmployees.length,
          salaryCount: deptSalaries.length
        };
      });
      setSalaryByDepartment(byDept);

      // Employee count by department
      const byEmpCount = departments.map(dept => ({
        departmentName: dept.departmentName,
        count: employees.filter(emp => emp.departmentCode === dept.departmentCode).length
      }));
      setEmployeeCount(byEmpCount);

      setError(null);
    } catch (err) {
      setError('Failed to fetch report data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedMonth]);

  useEffect(() => {
    fetchReportData();
  }, [fetchReportData]);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Payroll Reports</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div style={{ marginBottom: '20px' }}>
        <label>Select Month: </label>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          style={{ padding: '8px 12px', borderRadius: '4px', border: '1px solid #bdc3c7' }}
        />
      </div>

      {loading ? (
        <p>Loading report data...</p>
      ) : (
        <>
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#3498db', fontSize: '24px', margin: '10px 0' }}>{reportData.totalEmployees}</h3>
              <p>Total Employees</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#27ae60', fontSize: '24px', margin: '10px 0' }}>{reportData.totalDepartments}</h3>
              <p>Total Departments</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#e74c3c', fontSize: '24px', margin: '10px 0' }}>${reportData.totalPayroll.toFixed(2)}</h3>
              <p>Total Payroll ({selectedMonth})</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ color: '#f39c12', fontSize: '24px', margin: '10px 0' }}>${reportData.averageSalary.toFixed(2)}</h3>
              <p>Average Salary</p>
            </div>
          </div>

          {/* Salary by Department */}
          <div className="card" style={{ marginBottom: '30px' }}>
            <div className="card-header">
              <h2>Salary by Department ({selectedMonth})</h2>
            </div>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Employee Count</th>
                    <th>Processed Salaries</th>
                    <th>Total Payroll</th>
                    <th>Average Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {salaryByDepartment.map((dept, idx) => (
                    <tr key={idx}>
                      <td>{dept.departmentName}</td>
                      <td>{dept.employeeCount}</td>
                      <td>{dept.salaryCount}</td>
                      <td>${dept.totalSalary.toFixed(2)}</td>
                      <td>${dept.salaryCount > 0 ? (dept.totalSalary / dept.salaryCount).toFixed(2) : '0.00'}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: 'bold', backgroundColor: '#ecf0f1' }}>
                    <td>TOTAL</td>
                    <td>{salaryByDepartment.reduce((sum, d) => sum + d.employeeCount, 0)}</td>
                    <td>{salaryByDepartment.reduce((sum, d) => sum + d.salaryCount, 0)}</td>
                    <td>${salaryByDepartment.reduce((sum, d) => sum + d.totalSalary, 0).toFixed(2)}</td>
                    <td>${reportData.averageSalary.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Employee Count by Department */}
          <div className="card">
            <div className="card-header">
              <h2>Employee Count by Department</h2>
            </div>
            <div className="table-responsive">
              <table>
                <thead>
                  <tr>
                    <th>Department</th>
                    <th>Number of Employees</th>
                  </tr>
                </thead>
                <tbody>
                  {employeeCount.map((dept, idx) => (
                    <tr key={idx}>
                      <td>{dept.departmentName}</td>
                      <td>{dept.count}</td>
                    </tr>
                  ))}
                  <tr style={{ fontWeight: 'bold', backgroundColor: '#ecf0f1' }}>
                    <td>TOTAL</td>
                    <td>{employeeCount.reduce((sum, d) => sum + d.count, 0)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Print Button */}
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button
              className="btn-primary"
              onClick={() => window.print()}
            >
              Print Report
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ReportsPage;
