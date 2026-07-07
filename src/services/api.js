import axios from "axios";

const API = axios.create({
  baseURL: "https://farmer-crop-advisory-system-backend.onrender.com/api",
  timeout: 10000,
});

API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;