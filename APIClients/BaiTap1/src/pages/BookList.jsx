import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { bookService } from "../services/bookService";

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await bookService.getAll();
      setBooks(response.data);
    } catch (error) {
      console.error("Lỗi khi tải danh sách sách:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  const handleDelete = async (id) => {
    try {
      await bookService.remove(id);
      alert("Delete book successfully!");
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (error) {
      console.error("Lỗi khi xóa sách:", error);
      alert("Delete failed!");
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Library</h1>
        <button
          onClick={() => navigate("/add")}
          style={{ padding: "8px 16px", background: "#28a745", color: "#fff", border: "none", cursor: "pointer" }}
        >
          Add a new Book
        </button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Quantity</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.quantity}</td>
              <td>
                <button
                  onClick={() => navigate(`/edit/${book.id}`)}
                  style={{ marginRight: "8px", cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(book.id)}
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

export default BookList;