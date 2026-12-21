import axios from "axios";

const API_BASE_URL = "http://localhost:3001/books";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const bookService = {
  getAll: () => apiClient.get("/"),
  getById: (id) => apiClient.get(`/${id}`),
  create: (bookData) => apiClient.post("/", bookData),
  update: (id, bookData) => apiClient.put(`/${id}`, bookData),
  remove: (id) => apiClient.delete(`/${id}`),
};