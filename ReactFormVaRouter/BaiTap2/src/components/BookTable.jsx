import React from "react";

export default function BookTable({ books, onEdit, onDelete }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Title</th>
          <th>Number</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.length === 0 ? (
          <tr>
            <td colSpan="3" style={{ textAlign: "center" }}>
              Chưa có dữ liệu sách
            </td>
          </tr>
        ) : (
          books.map((book, index) => (
            <tr key={`${book.title}-${index}`}>
              <td>{book.title}</td>
              <td>{book.number}</td>
              <td className="actions">
                <button type="button" onClick={() => onEdit(index)}>
                  Edit
                </button>
                <button type="button" onClick={() => onDelete(index)}>
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}