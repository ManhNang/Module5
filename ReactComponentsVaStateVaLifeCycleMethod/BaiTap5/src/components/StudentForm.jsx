import { useState, useEffect } from "react";

const INITIAL_FORM = { name: "", phone: "", email: "" };

function StudentForm({ onSave, editingStudent, onCancelEdit }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");

  // Khi người dùng bấm Edit ở bảng, đổ dữ liệu học sinh đó lên Form
  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        phone: editingStudent.phone,
        email: editingStudent.email,
      });
      setError("");
    } else {
      setForm(INITIAL_FORM);
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Kiểm tra dữ liệu hợp lệ (Validation)
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setError("Vui lòng nhập đầy đủ Tên, Số điện thoại và Email!");
      return;
    }
    if (!/^\d+$/.test(form.phone.trim())) {
      setError("Số điện thoại chỉ được chứa chữ số!");
      return;
    }

    onSave({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    });

    setForm(INITIAL_FORM);
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "24px" }}>
      {error && <p style={{ color: "red", marginBottom: "8px" }}>{error}</p>}

      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "inline-block", width: "80px" }}>Name:</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Nhập họ tên..."
        />
      </div>

      <div style={{ marginBottom: "10px" }}>
        <label style={{ display: "inline-block", width: "80px" }}>Phone:</label>
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Nhập số điện thoại..."
        />
      </div>

      <div style={{ marginBottom: "12px" }}>
        <label style={{ display: "inline-block", width: "80px" }}>Email:</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Nhập email..."
        />
      </div>

      <button type="submit" style={{ padding: "6px 14px", cursor: "pointer" }}>
        {editingStudent ? "Update" : "Submit"}
      </button>

      {editingStudent && (
        <button
          type="button"
          onClick={onCancelEdit}
          style={{ marginLeft: "8px", padding: "6px 14px", cursor: "pointer" }}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

export default StudentForm;