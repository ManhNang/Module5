import React, { useState } from "react";
import BookForm from "./components/BookForm";
import BookTable from "./components/BookTable";
import "./App.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [indexSelected, setIndexSelected] = useState(-1);

  const selectedBook = indexSelected > -1 ? books[indexSelected] : null;

  const handleSaveBook = (bookData) => {
    if (indexSelected > -1) {
      setBooks((prev) =>
        prev.map((item, idx) => (idx === indexSelected ? bookData : item))
      );
      setIndexSelected(-1);
    } else {
      setBooks((prev) => [...prev, bookData]);
    }
  };

  const handleSelectEdit = (index) => {
    setIndexSelected(index);
  };

  const handleDeleteBook = (index) => {
    setBooks((prev) => prev.filter((_, idx) => idx !== index));
    if (index === indexSelected) {
      setIndexSelected(-1);
    }
  };

  return (
    <main className="container">
      <h1>Library</h1>
      <BookForm selectedBook={selectedBook} onSave={handleSaveBook} />
      <BookTable
        books={books}
        onEdit={handleSelectEdit}
        onDelete={handleDeleteBook}
      />
    </main>
  );
}