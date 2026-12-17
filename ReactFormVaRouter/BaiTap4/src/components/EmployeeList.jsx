import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { EMPLOYEES } from "../data/employees";
import { ROUTES, MESSAGES } from "../constants/auth";

export default function EmployeeList() {
  const location = useLocation();
  const navigate = useNavigate();
  const account = location.state?.account;

  if (!account) {
    return (
      <div className="card">
        <h2>Truy cập bị từ chối</h2>
        <p className="error">{MESSAGES.UNAUTHORIZED}</p>
        <Link to={ROUTES.LOGIN} className="btn">
          Quay lại trang Đăng nhập
        </Link>
      </div>
    );
  }

  const handleViewDetail = (employee) => {
    navigate(ROUTES.EMPLOYEE_DETAIL, {
      state: { employee, account },
    });
  };

  return (
    <div className="card card-wide">
      <div className="header-bar">
        <div>
          <h1>Danh sách Nhân viên</h1>
          <p className="welcome-text">
            Tài khoản: <strong>{account.email}</strong>
          </p>
        </div>
        <Link to={ROUTES.LOGIN} className="btn btn-outline">
          Đăng xuất
        </Link>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {EMPLOYEES.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.age}</td>
              <td>
                <button type="button" onClick={() => handleViewDetail(employee)}>
                  Detail
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}