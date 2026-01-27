import { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

export const UserContext = createContext();

const UserContextProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [userEmail, setUserEmail] = useState("");
  const [serverError, setServerError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigate = useNavigate();

  const authenticateUser = async (url, form) => {
    try {
      const { data } = await axios.post(url, form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.email);

      console.log("LOGIN RESPONSE:", data);
      updateTokenFromStorage();
      setIsAuthenticated(true);
      setServerError("");
    } catch (err) {
      if (err.response?.status === 400) {
        const backendErrorMsg = err.response?.data.error;
        switch (backendErrorMsg) {
          case "Invalid password":
            setServerError("Contraseña inválida");
            break;
          case "User already exists":
            setServerError("El usuario ya existe");
            break;
          default:
            setServerError("Error en los datos proporcionados");
            break;
        }

        setTimeout(() => setServerError(""), 3000);
      } else {
        setServerError("Error al iniciar sesión");
      }
    }
  };
  useEffect(() => {
    const fetchUserProfile = async () => {
      if (token) {
        try {
          const res = await axios.get(
            "https://hito8-reactpizza.onrender.com/api/auth/me",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );

          setUserEmail(res.data.email);
        } catch (err) {
          console.log(err);
        }
      }
    };
    fetchUserProfile();
  }, [token]);

  const updateTokenFromStorage = () => {
    const newToken = localStorage.getItem("token");
    setToken(newToken || null);
  };

  useEffect(() => {
    updateTokenFromStorage();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");

    setToken(null);
    setUserEmail("");
    setIsAuthenticated(false);
    setServerError("");
    navigate("/login");
    toast.success("Session cerrada");
  };

  const handleLogout = () => {
    const toastId = toast.loading("Cerrando sesión...");

    setTimeout(() => {
      localStorage.removeItem("token");
      localStorage.removeItem("email");
      setToken(null);
      setUserEmail("");
      setIsAuthenticated(false);
      setServerError("");
      navigate("/");
      toast.dismiss(toastId);
      toast.success("👋 Sesión cerrada correctamente");
    }, 1200);
  };
  const stateGlobal = {
    token,
    logout,
    updateTokenFromStorage,
    userEmail,
    authenticateUser,
    serverError,
    isAuthenticated,
    handleLogout,
  };
  return (
    <UserContext.Provider value={stateGlobal}>{children}</UserContext.Provider>
  );
};

export default UserContextProvider;
