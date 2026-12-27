
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Services from "./pages/Services";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Navbar />

                <Routes>
                    {/* Public pages */}
                    <Route path="/" element={<Home />} />
                    <Route path="/services" element={<Services />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />

                    {/* Customer protected pages */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/booking/:serviceId" element={<Booking />} />
                        <Route path="/my-bookings" element={<MyBookings />} />
                    </Route>

                    {/* Admin protected pages */}
                    <Route element={<ProtectedRoute adminOnly={true} />}>
                        <Route path="/admin" element={<AdminDashboard />} />
                    </Route>

                    {/* Unknown pages */}
                    <Route path="*" element={<NotFound />} />
                </Routes>

                <Footer />
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
