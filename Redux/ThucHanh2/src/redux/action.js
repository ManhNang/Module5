import axios from "axios";

export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const FETCH_USER_SUCCESS = "FETCH_USER_SUCCESS";

// Async actionCreator xử lý logic đăng nhập
export const fakeLogin = (payload) => {
  return async (dispatch) => {
    const { username, password } = payload;
    if (username === "admin" && password === "123") {
      dispatch({ type: LOGIN_SUCCESS, payload });
      dispatch(getUser());
    } else {
      alert("Đăng nhập thất bại!");
    }
  };
};

// Async actionCreator gọi API lấy danh sách người dùng
export const getUser = () => {
  return async (dispatch) => {
    try {
      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );
      dispatch({ type: FETCH_USER_SUCCESS, payload: response.data });
    } catch (error) {
      console.error("Lỗi khi tải danh sách người dùng:", error);
    }
  };
};