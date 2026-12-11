import { useState } from "react";
import "./App.css";

function App() {
  // 1. Khai báo 3 state đúng theo hướng dẫn
  const [studentList, setStudentList] = useState([]);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const [indexSelected, setIndexSelected] = useState(-1);
  const [isValid, setIsValid] = useState(true);

  // 2. Xử lý thay đổi dữ liệu các ô input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // 3. Kiểm tra tính hợp lệ (Validate): đủ 3 trường và Phone chỉ chứa số
  const validate = () => {
    const { name, phone, email } = form;
    const isPhoneNumber = /^\d+$/.test(phone.trim());
    const valid =
      name.trim() !== "" &&
      phone.trim() !== "" &&
      email.trim() !== "" &&
      isPhoneNumber;

    setIsValid(valid);
    return valid;
  };

  // 4. Xử lý gửi biểu mẫu (Thêm mới hoặc Cập nhật theo indexSelected)
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newList = [...studentList];
    const cleanData = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
    };

    if (indexSelected > -1) {
      // Đang ở chế độ chỉnh sửa -> cập nhật tại đúng vị trí indexSelected
      newList.splice(indexSelected, 1, cleanData);
    } else {
      // Đang ở chế độ thêm mới (indexSelected === -1) -> thêm vào cuối danh sách
      newList.push(cleanData);
    }

    // Làm sạch form và đặt lại indexSelected về -1
    setStudentList(newList);
    setForm({ name: "", phone: "", email: "" });
    setIndexSelected(-1);
  };

  // 5. Chọn sinh viên để sửa: đổ dữ liệu lên form và lưu vị trí indexSelected
  const handleSelect = (student, index) => {
    setForm({ ...student });
    setIndexSelected(index);
    setIsValid(true);
  };

  // 6. Xóa sinh viên tại vị trí index được chọn
  const handleDelete = (index) => {
    const newList = [...studentList];
    newList.splice(index, 1);
    setStudentList(newList);

    // Reset form nếu đang chọn sửa dòng bị xóa
    if (indexSelected === index) {
      setForm({ name: "", phone: "", email: "" });
      setIndexSelected(-1);
    }
  };

  return (
    <div className="container">
      <h1>Student List</h1>

      {!isValid && (
        <p className="error-msg">
          Vui lòng nhập đầy đủ Name, Phone (chỉ chứa số) và Email!
        </p>
      )}

      <form>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Phone:</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {studentList.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.phone}</td>
              <td>{student.email}</td>
              <td>
                <button onClick={() => handleSelect(student, index)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(index)}>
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

export default App;