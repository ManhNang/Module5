import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import EmployeeList from "./components/EmployeeList";
import EmployeeDetail from "./components/EmployeeDetail";
import { ROUTES } from "./constants/auth";
import "./App.css";

export default function App() {
  return (
    <main className="app-container">
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.EMPLOYEES} element={<EmployeeList />} />
        <Route path={ROUTES.EMPLOYEE_DETAIL} element={<EmployeeDetail />} />
      </Routes>
    </main>
  );
}