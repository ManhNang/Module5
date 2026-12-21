import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { userService, articleService } from "../services/userArticleService";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await userService.getAll();
        setUsers(response.data);
      } catch (error) {
        console.error("Lỗi khi tải danh sách users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDeleteUser = async (userId) => {
    try {
      // Lấy các article thuộc về user này để xóa đồng thời
      const articlesRes = await articleService.getAll();
      const userArticles = articlesRes.data.filter(
        (article) => String(article.user_id) === String(userId)
      );

      await Promise.all([
        userService.remove(userId),
        ...userArticles.map((article) => articleService.remove(article.id)),
      ]);

      alert("Delete user and related articles successfully!");
      setUsers((prev) => prev.filter((user) => user.id !== userId));
    } catch (error) {
      console.error("Lỗi khi xóa user:", error);
      alert("Delete failed!");
    }
  };

  if (loading) return <p style={{ padding: "24px" }}>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Users</h1>
        <button
          onClick={() => navigate("/add")}
          style={{ padding: "8px 16px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" }}
        >
          Add User
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>
                <button
                  onClick={() => navigate(`/edit/${user.id}`)}
                  style={{ marginRight: "8px", cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteUser(user.id)}
                  style={{ cursor: "pointer" }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;