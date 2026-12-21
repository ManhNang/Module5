import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3001",
  headers: {
    "Content-Type": "application/json",
  },
});

export const userService = {
  getAll: () => apiClient.get("/users"),
  getById: (id) => apiClient.get(`/users/${id}`),
  create: (userData) => apiClient.post("/users", userData),
  update: (id, userData) => apiClient.put(`/users/${id}`, userData),
  remove: (id) => apiClient.delete(`/users/${id}`),
};

export const articleService = {
  getAll: () => apiClient.get("/articles"),
  create: (articleData) => apiClient.post("/articles", articleData),
  update: (id, articleData) => apiClient.put(`/articles/${id}`, articleData),
  remove: (id) => apiClient.delete(`/articles/${id}`),
};