import React from "react";

export default function FormField({
  label,
  name,
  type = "text",
  value,
  error,
  touched,
  onChange,
  onBlur,
}) {
  const hasError = Boolean(touched && error);

  return (
    <div className={`custom-input ${hasError ? "custom-input-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
      {hasError && <p className="error">{error}</p>}
    </div>
  );
}