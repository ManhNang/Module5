import React from "react";
import { useLocation, Link } from "react-router-dom";
import { ROUTES, MESSAGES } from "../constants/auth";

export default function Home() {
  const location = useLocation();
  const account = location.state?.account;

  if (!account) {
    return (
      <div className="card">
        <h2>Truy cập bị từ chối</h2>
        <p className="error">{MESSAGES.UNAUTHORIZED}</p>
        <Link to={ROUTES.LOGIN} className="link-btn">
          Quay lại trang Đăng nhập
        </Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h1>Home</h1>
      <p>
        Welcome, <strong>{account.email}</strong>!
      </p>
      <Link to={ROUTES.LOGIN} className="link-btn">
        Đăng xuất
      </Link>
    </div>
  );
}