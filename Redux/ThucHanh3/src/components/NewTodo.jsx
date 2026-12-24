import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodoAction } from "../redux/actions";
import { v4 as uuidv4 } from "uuid";

export default function NewTodo() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleInputChange = (e) => {
    setText(e.target.value);
  };

  const handleSubmit = () => {
    if (text.trim() !== "") {
      dispatch(
        addTodoAction({
          id: uuidv4(),
          text: text.trim(),
        })
      );
      setText("");
    }
  };

  return (
    <div className="row g-2 mb-3">
      <div className="col-md-6">
        <input
          type="text"
          placeholder="Enter a new task..."
          className="form-control"
          value={text}
          onChange={handleInputChange}
        />
      </div>
      <div className="col-auto">
        <button className="btn btn-primary" onClick={handleSubmit}>
          Add
        </button>
      </div>
    </div>
  );
}