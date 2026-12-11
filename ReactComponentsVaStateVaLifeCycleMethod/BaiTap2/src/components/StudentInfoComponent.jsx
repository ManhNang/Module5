const students = [
  { id: 1, name: "Nguyễn Văn A", age: 20, address: "Hà Nội" },
  { id: 2, name: "Trần Thị B", age: 21, address: "Đà Nẵng" },
  { id: 3, name: "Lê Văn C", age: 19, address: "TP. Hồ Chí Minh" },
  { id: 4, name: "Phạm Thị D", age: 22, address: "Cần Thơ" },
];

function StudentInfoComponent() {
  return (
    <div className="container mt-4">
      <h2 className="mb-3">Danh sách sinh viên</h2>
      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Họ và tên</th>
            <th>Tuổi</th>
            <th>Địa chỉ</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>{student.address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentInfoComponent;