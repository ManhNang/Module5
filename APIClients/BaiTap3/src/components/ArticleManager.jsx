import { useState, useEffect } from "react";
import { articleService } from "../services/userArticleService";

function ArticleManager({ userId }) {
  const [articles, setArticles] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  // State cho chế độ chỉnh sửa Article
  const [editingArticle, setEditingArticle] = useState(null);
  const [editTitle, setEditTitle] = useState("");

  useEffect(() => {
    const fetchUserArticles = async () => {
      try {
        const response = await articleService.getAll();
        const filtered = response.data.filter(
          (item) => String(item.user_id) === String(userId)
        );
        setArticles(filtered);
      } catch (error) {
        console.error("Lỗi khi tải danh sách article:", error);
      }
    };

    if (userId) {
      fetchUserArticles();
    }
  }, [userId]);

  const handleAddArticle = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert("Vui lòng nhập tiêu đề bài viết!");
      return;
    }

    try {
      const response = await articleService.create({
        title: newTitle.trim(),
        user_id: userId,
      });
      alert(`Create article successfully!\nData: ${JSON.stringify(response.data)}`);
      setArticles((prev) => [...prev, response.data]);
      setNewTitle("");
    } catch (error) {
      console.error("Lỗi khi tạo article:", error);
      alert("Failed to create article!");
    }
  };

  const handleStartEdit = (article) => {
    setEditingArticle(article);
    setEditTitle(article.title);
  };

  const handleCancelEdit = () => {
    setEditingArticle(null);
    setEditTitle("");
  };

  const handleUpdateArticle = async (e) => {
    e.preventDefault();
    if (!editTitle.trim()) {
      alert("Tiêu đề bài viết không được để trống!");
      return;
    }

    try {
      const response = await articleService.update(editingArticle.id, {
        ...editingArticle,
        title: editTitle.trim(),
      });
      alert(`Update article successfully!\nData: ${JSON.stringify(response.data)}`);
      setArticles((prev) =>
        prev.map((item) => (item.id === editingArticle.id ? response.data : item))
      );
      handleCancelEdit();
    } catch (error) {
      console.error("Lỗi khi cập nhật article:", error);
      alert("Failed to update article!");
    }
  };

  const handleDeleteArticle = async (articleId) => {
    try {
      await articleService.remove(articleId);
      alert("Delete article successfully!");
      setArticles((prev) => prev.filter((item) => item.id !== articleId));
    } catch (error) {
      console.error("Lỗi khi xóa article:", error);
      alert("Failed to delete article!");
    }
  };

  return (
    <div style={{ marginTop: "32px", borderTop: "1px solid #ddd", paddingTop: "20px" }}>
      <h2>Articles</h2>

      {/* Nếu đang bấm Edit 1 article -> hiển thị form Update / Cancel */}
      {editingArticle ? (
        <form onSubmit={handleUpdateArticle} style={{ marginBottom: "20px", maxWidth: "420px" }}>
          <div style={{ marginBottom: "10px" }}>
            <label htmlFor="edit-article" style={{ display: "block", marginBottom: "4px" }}>
              Edit Article Title
            </label>
            <input
              id="edit-article"
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>
          <button
            type="submit"
            style={{ padding: "8px 16px", marginRight: "8px", cursor: "pointer" }}
          >
            Update
          </button>
          <button
            type="button"
            onClick={handleCancelEdit}
            style={{ padding: "8px 16px", cursor: "pointer" }}
          >
            Cancel
          </button>
        </form>
      ) : (
        /* Giao diện quản lý Article mặc định: Form thêm mới + Bảng danh sách */
        <>
          <form onSubmit={handleAddArticle} style={{ display: "flex", gap: "8px", marginBottom: "20px", maxWidth: "420px" }}>
            <input
              type="text"
              placeholder="Article title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ flex: 1, padding: "8px" }}
            />
            <button
              type="submit"
              style={{ padding: "8px 16px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" }}
            >
              Add
            </button>
          </form>

          <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.length === 0 ? (
                <tr>
                  <td colSpan="2" style={{ textAlign: "center" }}>
                    Chưa có bài viết nào.
                  </td>
                </tr>
              ) : (
                articles.map((article) => (
                  <tr key={article.id}>
                    <td>{article.title}</td>
                    <td>
                      <button
                        onClick={() => handleStartEdit(article)}
                        style={{ marginRight: "8px", cursor: "pointer" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteArticle(article.id)}
                        style={{ cursor: "pointer" }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}

export default ArticleManager;