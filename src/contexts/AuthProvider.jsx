import { createContext, useEffect, useState } from "react";
import { fetchDocumentsRealtime } from "../services/fibaseService";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [isLogin, setIsLogin] = useState(null);
  const navigate = useNavigate();
  useEffect(() => {
    const checkLogin = localStorage.getItem("isLogin");
    if(checkLogin) {
          setIsLogin(JSON.parse(checkLogin));
    }
  }, []);

  const handleLoginAcc = (acc) => {
    setIsLogin(acc);
    localStorage.setItem("isLogin", JSON.stringify(acc));
  };

  const handleLogout = () => {
    localStorage.removeItem("isLogin");
    setIsLogin(null);
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ isLogin, handleLoginAcc, handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
