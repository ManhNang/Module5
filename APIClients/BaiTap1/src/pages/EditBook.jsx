import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { bookService } from "../services/bookService";

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const response = await bookService.getById(id);
        setBook({
          title: response.data.title,
          quantity: response.data.quantity,
        });
      } catch (error) {
        console.error("Không tìm thấy sách:", error);
        navigate("/");
      }
    };

    fetchBook();
  }, [id, navigate]);

  const handleUpdate = async (updatedData) => {
    try {
      const response = await bookService.update(id, updatedData);
      alert(`Update book successfully!\nData: ${JSON.stringify(response.data)}`);
      navigate("/");
    } catch (error) {
      console.error("Lỗi khi cập nhật sách:", error);
      alert("Failed to update book!");
    }
  };

  if (!book) return <p style={{ padding: "24px" }}>Loading...</p>;

  return (
    <div style={{ padding: "24px" }}>
      <h1>Edit</h1>
      <BookForm initialData={book} submitLabel="Save" onSubmit={handleUpdate} />
    </div>
  );
}

export default EditBook;