import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  // Khởi tạo state lưu trữ danh sách người dùng kèm thông tin bài viết
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Tạo 2 request API lấy dữ liệu người dùng và bài viết
    const getUsers = axios.get("http://localhost:3001/users");
    const getArticles = axios.get("http://localhost:3001/articles");

    // Gọi đồng thời cả 2 API
    axios
      .all([getUsers, getArticles])
      .then(
        axios.spread((resUsers, resArticles) => {
          // Khớp nối danh sách bài viết vào từng người dùng theo userId
          const userData = resUsers.data.map((user) => {
            const userArticles = resArticles.data.filter(
              (article) => article.userId == user.id
            );
            return {
              ...user,
              articles: userArticles
            };
          });
          setUsers(userData);
        })
      )
      .catch((err) => {
        console.error("Lỗi khi tải dữ liệu từ API:", err);
      });
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Danh sách người dùng và số bài viết</h1>

        <table style={styles.table}>
          <thead>
            <tr style={styles.headerRow}>
              <th style={styles.headerCell}>Tên người dùng</th>
              <th style={styles.headerCell}>Năm sinh</th>
              <th style={styles.headerCell}>Số bài viết</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={styles.bodyRow}>
                <td style={styles.cell}>{user.name}</td>
                <td style={{ ...styles.cell, textAlign: "center" }}>
                  {user.birthday}
                </td>
                <td style={{ ...styles.cell, textAlign: "center" }}>
                  {user.articles ? user.articles.length : 0}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f4f6f9",
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    boxSizing: "border-box"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
    padding: "30px",
    maxWidth: "700px",
    width: "100%"
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
    color: "#2c3e50",
    fontSize: "1.6rem"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  headerRow: {
    backgroundColor: "#0070f3",
    color: "white"
  },
  headerCell: {
    padding: "14px",
    fontWeight: "bold",
    textAlign: "left",
    fontSize: "1rem"
  },
  bodyRow: {
    backgroundColor: "#f9f9f9"
  },
  cell: {
    padding: "12px",
    borderTop: "1px solid #ddd"
  }
};

export default App;