import { useState } from "react";

function TodoInput({ onAddTodo }) {
  const [item, setItem] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // Hỗ trợ nhấn Enter lẫn bấm nút Add mà không tải lại trang
    const trimmedItem = item.trim();

    if (!trimmedItem) return; // Không cho phép thêm công việc rỗng

    onAddTodo(trimmedItem); // Gửi công việc mới lên cho App.jsx
    setItem(""); // Tự động xóa sạch ô nhập liệu
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
      <input
        type="text"
        placeholder="Nhập công việc cần làm..."
        value={item}
        onChange={(e) => setItem(e.target.value)}
        style={{ flex: 1, padding: "8px" }}
      />
      <button type="submit" style={{ padding: "8px 16px", cursor: "pointer" }}>
        Add
      </button>
    </form>
  );
}

export default TodoInput;