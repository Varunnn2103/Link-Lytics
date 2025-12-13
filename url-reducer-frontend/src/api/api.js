import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true, // <— important for cookie-based auth
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;
