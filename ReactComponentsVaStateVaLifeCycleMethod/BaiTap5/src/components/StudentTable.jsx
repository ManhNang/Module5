function StudentTable({ studentList, onEdit, onDelete }) {
  return (
    <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ backgroundColor: "#f2f2f2", textAlign: "left" }}>
          <th>Name</th>
          <th>Phone</th>
          <th>Email</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {studentList.length === 0 ? (
          <tr>
            <td colSpan="4" style={{ textAlign: "center", color: "#888" }}>
              Chưa có học sinh nào trong danh sách.
            </td>
          </tr>
        ) : (
          studentList.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.phone}</td>
              <td>{student.email}</td>
              <td>
                <button
                  onClick={() => onEdit(student)}
                  style={{ marginRight: "6px", cursor: "pointer" }}
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(student.id)}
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
  );
}

export default StudentTable;