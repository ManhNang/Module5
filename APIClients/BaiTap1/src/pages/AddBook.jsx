import { useNavigate } from "react-router-dom";
import BookForm from "../components/BookForm";
import { bookService } from "../services/bookService";

function AddBook() {
  const navigate = useNavigate();

  const handleCreate = async (bookData) => {
    try {
      const response = await bookService.create(bookData);
      alert(`Create book successfully!\nData: ${JSON.stringify(response.data)}`);
      navigate("/");
    } catch (error) {
      console.error("Lỗi khi tạo sách:", error);
      alert("Failed to create book!");
    }
  };

  return (
    <div style={{ padding: "24px" }}>
      <h1>Add a new Book</h1>
      <BookForm submitLabel="Add" onSubmit={handleCreate} />
    </div>
  );
}

export default AddBook;