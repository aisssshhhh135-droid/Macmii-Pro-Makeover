
import { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Restore login when the page is refreshed
    useEffect(() => {
        const checkLogin = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await API.get("/auth/profile");
                setUser(response.data.user);
            } catch (error) {
                localStorage.removeItem("token");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkLogin();
    }, []);

    // Login customer or admin
    const login = async (email, password) => {
        const response = await API.post("/auth/login", {
            email,
            password
        });

        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);

        return response.data.user;
    };

    // Register customer
    const register = async (name, email, password) => {
        const response = await API.post("/auth/register", {
            name,
            email,
            password
        });

        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);

        return response.data.user;
    };

    // Logout
    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                register,
                logout,
                isAuthenticated: !!user,
                isAdmin: user?.role === "admin"
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

// Custom hook to access authentication
export const useAuth = () => {
    return useContext(AuthContext);
};
