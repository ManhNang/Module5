import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES, MESSAGES } from "../constants/auth";

export default function EmployeeDetail() {
  const location = useLocation();
  const navigate = useNavigate();
  const employee = location.state?.employee;
  const account = location.state?.account;

  const handleBack = () => {
    navigate(ROUTES.EMPLOYEES, { state: { account } });
  };

  if (!employee) {
    return (
      <div className="card">
        <h2>Thông báo</h2>
        <p className="error">{MESSAGES.NO_EMPLOYEE}</p>
        <button type="button" onClick={handleBack}>
          Quay lại danh sách
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Chi tiết Nhân viên</h1>
      <ul className="detail-list">
        <li>
          <strong>ID:</strong> {employee.id}
        </li>
        <li>
          <strong>Name:</strong> {employee.name}
        </li>
        <li>
          <strong>Age:</strong> {employee.age}
        </li>
      </ul>
      <button type="button" onClick={handleBack}>
        Quay lại
      </button>
    </div>
  );
}