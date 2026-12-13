import { createContext, useContext, useEffect, useState } from "react";
import api from "./api";

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem("token"));

  const loadUser = async () => {
    try {
      const { data } = await api.get("/api/users/me");
      setUser(data.data);
    } catch {
      // /me kaam na kare to token se email/id nikal lo (role unknown => student)
      try {
        const p = JSON.parse(atob(localStorage.getItem("token").split(".")[1]));
        setUser({ _id: p.id, email: p.email, username: p.email, role: p.role || "student" });
      } catch {
        setUser(null);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (localStorage.getItem("token")) loadUser();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post("/api/auth", { email, password });
    if (!data.token) throw new Error("Invalid email or password");
    localStorage.setItem("token", data.token);
    await loadUser();
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <Ctx.Provider value={{ user, loading, login, logout, loadUser, isAdmin: user?.role === "admin" }}>
      {children}
    </Ctx.Provider>
  );
}
