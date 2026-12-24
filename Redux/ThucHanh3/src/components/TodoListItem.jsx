import { useDispatch } from "react-redux";
import { deleteTodoAction } from "../redux/actions";

export default function TodoListItem({ todo }) {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(deleteTodoAction(todo.id));
  };

  return (
    <div className="d-flex justify-content-between align-items-center border-bottom py-2">
      <span className="fs-5">{todo.text}</span>
      <button className="btn btn-danger btn-sm" onClick={handleRemove}>
        Remove
      </button>
    </div>
  );
}