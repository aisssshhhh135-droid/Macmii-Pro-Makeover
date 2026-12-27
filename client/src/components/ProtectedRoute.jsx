
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute = ({ adminOnly = false }) => {
    const { user, loading } = useAuth();

    // Wait until login status is checked
    if (loading) {
        return <p>Loading...</p>;
    }

    // Redirect users who are not logged in
    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // Prevent customers from accessing admin pages
    if (adminOnly && user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
