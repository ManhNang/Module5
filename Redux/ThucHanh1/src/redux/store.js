import { createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import rootReducer from "./reducer";
import rootSaga from "../saga/userSaga";

// Tạo Saga Middleware
const sagaMiddleware = createSagaMiddleware();

// Tạo Store tích hợp Saga Middleware
const store = createStore(
  rootReducer,
  applyMiddleware(sagaMiddleware)
);

// Khởi chạy Root Saga
sagaMiddleware.run(rootSaga);

export default store;