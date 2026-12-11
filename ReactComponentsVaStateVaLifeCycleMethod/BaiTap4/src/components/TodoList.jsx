function TodoList({ list }) {
  if (list.length === 0) {
    return <p style={{ color: "#888" }}>Chưa có công việc nào.</p>;
  }

  return (
    <ul style={{ paddingLeft: "20px", lineHeight: "1.8" }}>
      {list.map((todo) => (
        <li key={todo.id}>{todo.text}</li>
      ))}
    </ul>
  );
}

export default TodoList;