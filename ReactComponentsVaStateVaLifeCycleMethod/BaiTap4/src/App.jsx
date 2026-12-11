import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [list, setList] = useState([]);

  const handleAddTodo = (newText) => {
    const newTodo = {
      id: Date.now(), // Tạo mã định danh duy nhất cho thuộc tính key
      text: newText,
    };
    setList((prevList) => [...prevList, newTodo]);
  };

  return (
    <div style={{ maxWidth: "450px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Todo List</h1>
      <TodoInput onAddTodo={handleAddTodo} />
      <TodoList list={list} />
    </div>
  );
}

export default App;