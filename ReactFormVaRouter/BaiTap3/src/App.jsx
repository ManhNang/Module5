import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import { ROUTES } from "./constants/auth";
import "./App.css";

export default function App() {
  return (
    <main className="app-container">
      <Routes>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.HOME} element={<Home />} />
      </Routes>
    </main>
  );
}