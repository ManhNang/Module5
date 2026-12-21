import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { userService } from "../services/userArticleService";
import ArticleManager from "../components/ArticleManager";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [currentUserId, setCurrentUserId] = useState(id || null);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        const response = await userService.getById(id);
        setName(response.data.name || "");
      } catch (error) {
        console.error("Không tìm thấy user:", error);
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, navigate]);

  const handleSubmitUser = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      alert("Vui lòng nhập tên user!");
      return;
    }

    try {
      if (!currentUserId) {
        // Chế độ Tạo mới
        const response = await userService.create({ name: name.trim() });
        alert(`Create user successfully!\nData: ${JSON.stringify(response.data)}`);
        setCurrentUserId(response.data.id);
      } else {
        // Chế độ Cập nhật
        const response = await userService.update(currentUserId, { name: name.trim() });
        alert(`Update user successfully!\nData: ${JSON.stringify(response.data)}`);
      }
    } catch (error) {
      console.error("Lỗi khi lưu user:", error);
      alert("Operation failed!");
    }
  };

  if (loading) return <p style={{ padding: "24px" }}>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>User Detail</h1>
        <button
          onClick={() => navigate("/")}
          style={{ padding: "8px 16px", cursor: "pointer" }}
        >
          Back to Home
        </button>
      </div>

      <form onSubmit={handleSubmitUser} style={{ marginTop: "16px", maxWidth: "420px" }}>
        <div style={{ marginBottom: "12px" }}>
          <label htmlFor="name" style={{ display: "block", marginBottom: "4px" }}>
            Name
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          style={{ padding: "8px 20px", background: "#007bff", color: "#fff", border: "none", cursor: "pointer" }}
        >
          {currentUserId ? "Update" : "Add"}
        </button>
      </form>

      {/* Chỉ hiển thị phần quản lý Articles khi đã có user (đã tạo hoặc đang sửa) */}
      {currentUserId && <ArticleManager userId={currentUserId} />}
    </div>
  );
}

export default UserDetail;