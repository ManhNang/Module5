import NewTodo from "./components/NewTodo";
import TodoList from "./components/TodoList";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <div className="container mt-5" style={{ maxWidth: "700px" }}>
      <h1 className="mb-4 text-primary">Todo List</h1>
      <NewTodo />
      <hr />
      <TodoList />
    </div>
  );
}

export default App;