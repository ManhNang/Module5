import axios from "axios";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const FETCH_POSTS_SUCCESS = "FETCH_POSTS_SUCCESS";
export const ADD_POST_SUCCESS = "ADD_POST_SUCCESS";
export const UPDATE_POST_SUCCESS = "UPDATE_POST_SUCCESS";

// Lấy danh sách bài viết
export const fetchPosts = () => async (dispatch) => {
  try {
    const response = await axios.get(API_URL);
    dispatch({
      type: FETCH_POSTS_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    console.error("Lỗi khi tải danh sách bài viết:", error);
  }
};

// Thêm bài viết mới
export const addPost = (newPost) => async (dispatch) => {
  try {
    const response = await axios.post(API_URL, newPost);
    dispatch({
      type: ADD_POST_SUCCESS,
      payload: response.data,
    });
    alert("Thêm bài viết thành công!");
    return true;
  } catch (error) {
    alert(`Thêm thất bại! Lỗi: ${error.message}`);
    return false;
  }
};

// Cập nhật bài viết
export const updatePost = (id, updatedPost) => async (dispatch) => {
  try {
    const response = await axios.put(`${API_URL}/${id}`, updatedPost);
    dispatch({
      type: UPDATE_POST_SUCCESS,
      payload: response.data,
    });
    alert("Cập nhật bài viết thành công!");
    return true;
  } catch (error) {
    alert(`Cập nhật thất bại! Lỗi: ${error.message}`);
    return false;
  }
};