import { createContext, useContext, useState } from "react";
import { loginUser, registerUser } from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("lpg_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("lpg_token"));

  const login = async (email, password) => {
    const data = await loginUser({ email, password });
    localStorage.setItem("lpg_user", JSON.stringify(data.user));
    localStorage.setItem("lpg_token", data.token);
    setUser(data.user);
    setToken(data.token);
  };

  const register = async (name, email, password) => {
    const data = await registerUser({ name, email, password });
    localStorage.setItem("lpg_user", JSON.stringify(data.user));
    localStorage.setItem("lpg_token", data.token);
    setUser(data.user);
    setToken(data.token);
  };

  const logout = () => {
    localStorage.removeItem("lpg_user");
    localStorage.removeItem("lpg_token");
    setUser(null);
    setToken(null);
  };

  const isAdmin = user?.role === "admin";

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
