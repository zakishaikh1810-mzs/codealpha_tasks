import { createContext, useContext, useState } from "react";
import { api } from "../api.js";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem("user")); } catch { return null; } });
  const save = ({ token, user }) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };
  const signup = async (form) => save(await api("/auth/signup", { method: "POST", body: form }));
  const login = async (form) => save(await api("/auth/login", { method: "POST", body: form }));
  const logout = () => { localStorage.removeItem("token"); localStorage.removeItem("user"); setUser(null); };
  return <AuthContext.Provider value={{ user, signup, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
