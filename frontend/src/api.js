import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000" });

api.interceptors.request.use((c) => {
  const t = localStorage.getItem("token");
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

// token expire (1 hour) ho jaye to automatically logout
api.interceptors.response.use(
  (r) => r,
  (e) => {
    const m = e.response?.data?.message || "";
    if (/jwt expired|invalid token|jwt malformed|invalid signature/i.test(m) && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(e);
  }
);

// backend ka getProduct route DELETE method pe hai (body mein filter)
export const getProducts = (filter = {}) => api.delete("/api/product/getProduct", { data: filter });

export default api;
