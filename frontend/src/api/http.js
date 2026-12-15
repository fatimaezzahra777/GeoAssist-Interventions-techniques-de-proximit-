import axios from "axios";

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

http.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = error.config?.url ?? "";
    if (error.response?.status === 401 && !url.includes("/auth/login") && window.location.pathname !== "/login") {
      localStorage.removeItem("token");
      window.location.assign("/login?expired=1");
    }
    return Promise.reject(error);
  }
);