import { createContext, useContext, useEffect, useState } from "react";
import { http } from "../api/http.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }){
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() =>{
        const token = localStorage.getItem("token");
        if(!token){
            setLoading(false);
            return;
        }
        http
          .get("/auth/me")
          .then((res) => setUser(res.data))
          .catch(() => localStorage.removeItem("token"))
          .finally(() => setLoading(false));
    }, []);

    const login = async (email, motDePasse) => {
        const{ data } = await http.post("/auth/login", { email, motDePasse });
        localStorage.setItem("token", data.token);
        setUser(data.user);
        return data.user;
    };
    const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };
  const updateUser = (changes) => {
    setUser((current) => current ? { ...current, ...changes } : current);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
