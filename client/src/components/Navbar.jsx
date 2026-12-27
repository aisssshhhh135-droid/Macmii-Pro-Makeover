
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Navbar.css";

function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="nav-logo">
                Macmii <span>Pro Makeover</span>
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/services">Services</Link>

                {!user && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="nav-register">
                            Get Started
                        </Link>
                    </>
                )}

                {user && !isAdmin && (
                    <>
                        <Link to="/my-bookings">My Bookings</Link>
                        <span className="nav-user">
                            Hi, {user.name}
                        </span>
                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}

                {user && isAdmin && (
                    <>
                        <Link to="/admin">Admin Dashboard</Link>
                        <span className="nav-user">
                            Hi, {user.name}
                        </span>
                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
