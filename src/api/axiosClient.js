// src/api/axiosClient.js
import axios from "axios";

// Allow configuration via Vite env vars, but keep a safe default for local dev.
// Example: VITE_API_BASE_URL=http://localhost:4000/api
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";

const axiosClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    "Content-Type": "application/json"
  }
});

// Attach JWT token from localStorage on every request (if present)
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosClient;
