import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FormField from "./FormField";
import { DEMO_ACCOUNT, ROUTES, MESSAGES } from "../constants/auth";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      form.email.trim() === DEMO_ACCOUNT.email &&
      form.password === DEMO_ACCOUNT.password
    ) {
      navigate(ROUTES.EMPLOYEES, {
        state: { account: { email: form.email.trim() } },
      });
    } else {
      setError(MESSAGES.INVALID_CREDENTIALS);
    }
  };

  return (
    <div className="card">
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <FormField
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
      </form>
    </div>
  );
}