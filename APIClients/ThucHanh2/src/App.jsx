import { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

function App() {
  // State lưu trữ danh sách người dùng lấy từ API
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Gọi API lấy danh sách người dùng khi Component vừa mount
    axios
      .get("http://localhost:3001/users")
      .then((res) => {
        setUsers(res.data); // Lưu dữ liệu nhận được vào state
      })
      .catch((err) => {
        console.error("Lỗi khi kết nối tới API:", err);
      });
  }, []); // Mảng phụ thuộc rỗng đảm bảo useEffect chỉ chạy 1 lần duy nhất

  return (
    <div className="user-list-container">
      <div className="user-list-card">
        <h1 className="user-list-title">
          <span className="title-icon">📋</span>
          Danh Sách Người Dùng
        </h1>

        <div className="user-list-content">
          {users.length > 0 ? (
            <ul className="user-list">
              {users.map((user) => (
                <li key={user.id} className="user-item">
                  <div className="user-avatar">
                    <span className="avatar-icon">👤</span>
                  </div>
                  <div className="user-info">
                    <h3 className="user-name">{user.name}</h3>
                    <p className="user-birthday">Sinh năm: {user.birthday}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="loading">
              <div className="loading-spinner"></div>
              <p>Đang tải danh sách người dùng...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;