import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { updatePost } from "../redux/action";

function EditPost() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const existingPost = useSelector((state) =>
    state.posts.find((post) => post.id === Number(id))
  );

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (existingPost) {
      setTitle(existingPost.title);
      setBody(existingPost.body);
    }
  }, [existingPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) {
      alert("Vui lòng nhập đầy đủ Title và Content!");
      return;
    }

    const isSuccess = await dispatch(updatePost(id, { id: Number(id), title, body }));
    if (isSuccess) {
      navigate("/");
    }
  };

  if (!existingPost) {
    return (
      <div style={{ padding: "20px" }}>
        <p>Không tìm thấy bài viết.</p>
        <button onClick={() => navigate("/")}>Quay lại</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "12px" }}>
          <label style={{ display: "block", marginBottom: "4px" }}>Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label style={{ display: "block", marginBottom: "4px" }}>Content</label>
          <textarea
            rows="5"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default EditPost;