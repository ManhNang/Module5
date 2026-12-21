import { useState, useEffect } from "react";

const INITIAL_STATE = { title: "", quantity: "" };

function BookForm({ initialData = INITIAL_STATE, submitLabel, onSubmit }) {
  const [formData, setFormData] = useState(initialData);

  useEffect(() => {
    setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity" ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert("Vui lòng nhập tiêu đề sách!");
      return;
    }
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "400px" }}>
      <div style={{ marginBottom: "12px" }}>
        <label htmlFor="title" style={{ display: "block", marginBottom: "4px" }}>
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label htmlFor="quantity" style={{ display: "block", marginBottom: "4px" }}>
          Quantity
        </label>
        <input
          id="quantity"
          name="quantity"
          type="number"
          min="0"
          value={formData.quantity}
          onChange={handleChange}
          required
          style={{ width: "100%", padding: "8px" }}
        />
      </div>

      <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
        {submitLabel}
      </button>
    </form>
  );
}

export default BookForm;