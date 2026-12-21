import axios from "axios";

const API_BASE_URL = "http://localhost:3001/contacts";
const UPLOAD_API_URL = "https://v2.convertapi.com/upload";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const contactService = {
  getAll: () => apiClient.get("/"),
  getById: (id) => apiClient.get(`/${id}`),
  create: (contactData) => apiClient.post("/", contactData),
  update: (id, contactData) => apiClient.put(`/${id}`, contactData),
  remove: (id) => apiClient.delete(`/${id}`),

  uploadImage: async (file) => {
    const fd = new FormData();
    fd.append("file", file);
    const response = await axios.post(UPLOAD_API_URL, fd);
    return response.data.Url;
  },
};