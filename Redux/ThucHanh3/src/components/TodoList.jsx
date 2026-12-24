import { useSelector } from "react-redux";
import TodoListItem from "./TodoListItem";

export default function TodoList() {
  const todos = useSelector((state) => state.todos);

  return (
    <div className="mt-3">
      {todos.length === 0 ? (
        <p className="text-muted">Danh sách công việc đang trống.</p>
      ) : (
        todos.map((todo) => (
          <TodoListItem key={todo.id} todo={todo} />
        ))
      )}
    </div>
  );
}