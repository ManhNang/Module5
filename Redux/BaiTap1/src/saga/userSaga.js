import axios from "axios";
import { call, put, takeLatest } from "redux-saga/effects";
import {
  FETCH_USERS_REQUEST,
  DELETE_USER_REQUEST,
  fetchUsersSuccess,
  deleteUserSuccess,
} from "../redux/action";

const API_URL = "https://jsonplaceholder.typicode.com/users";

// Worker Saga: Lấy danh sách users
function* fetchUsersSaga() {
  try {
    const response = yield call(axios.get, API_URL);
    yield put(fetchUsersSuccess(response.data));
  } catch (error) {
    console.error("Lỗi khi lấy danh sách user:", error);
  }
}

// Worker Saga: Xóa user theo id
function* deleteUserSaga(action) {
  try {
    const userId = action.payload;
    const response = yield call(axios.delete, `${API_URL}/${userId}`);
    alert(`Xóa thành công! Response status: ${response.status}`);
    yield put(deleteUserSuccess(userId));
  } catch (error) {
    alert(`Xóa thất bại! Lỗi: ${error.message}`);
  }
}

// Watcher Saga
export default function* rootSaga() {
  yield takeLatest(FETCH_USERS_REQUEST, fetchUsersSaga);
  yield takeLatest(DELETE_USER_REQUEST, deleteUserSaga);
}