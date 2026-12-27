
import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Dashboard.css";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchBookings = async () => {
        try {
            const response = await API.get("/appointments/my");
            setBookings(response.data.appointments);
        } catch (err) {
            setError("Unable to load your bookings.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBookings();
    }, []);

    const handleCancel = async (bookingId) => {
        const confirmCancel = window.confirm(
            "Are you sure you want to cancel this appointment?"
        );

        if (!confirmCancel) return;

        try {
            await API.patch(`/appointments/${bookingId}/cancel`);
            fetchBookings();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to cancel appointment."
            );
        }
    };

    if (loading) {
        return <p className="dashboard-message">Loading your bookings...</p>;
    }

    return (
        <section className="section dashboard-page">
            <div className="container">
                <p className="hero-tag">YOUR APPOINTMENTS</p>
                <h1 className="section-title">My Bookings</h1>
                <p className="section-description">
                    View and manage your beauty appointments.
                </p>

                {error && <p className="error-message">{error}</p>}

                {!error && bookings.length === 0 ? (
                    <div className="empty-state">
                        <h2>No bookings yet</h2>
                        <p>Explore our services and book your first appointment.</p>
                    </div>
                ) : (
                    <div className="bookings-list">
                        {bookings.map((booking) => (
                            <div className="booking-item" key={booking._id}>
                                <div className="booking-item-info">
                                    <h2>
                                        {booking.service?.name || "Service unavailable"}
                                    </h2>

                                    <p>
                                        Date:{" "}
                                        {new Date(
                                            booking.appointmentDate
                                        ).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric",
                                            timeZone: "UTC"
                                        })}
                                    </p>

                                    <p>
                                        Time: {booking.startTime} - {booking.endTime}
                                    </p>

                                    <p>
                                        Price: ₹{booking.service?.price ?? "N/A"}
                                    </p>
                                </div>

                                <div className="booking-item-actions">
                                    <span
                                        className={`status status-${booking.status}`}
                                    >
                                        {booking.status}
                                    </span>

                                    {(booking.status === "pending" ||
                                        booking.status === "confirmed") && (
                                        <button
                                            className="cancel-btn"
                                            onClick={() => handleCancel(booking._id)}
                                        >
                                            Cancel Booking
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default MyBookings;
