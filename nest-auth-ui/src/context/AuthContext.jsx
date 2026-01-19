import { createContext, useState } from "react";

export const AuthContext = createContext(null); // 👈 IMPORTANT

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    !!localStorage.getItem("accessToken")
  );

  const login = (tokens) => {
    localStorage.setItem("accessToken", tokens.accessToken);
    localStorage.setItem("refreshToken", tokens.refreshToken);
    setUser(true);
  };

  const logout = () => {
    localStorage.clear();
    setUser(false);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
