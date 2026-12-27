
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/Booking.css";

function Booking() {
    const { serviceId } = useParams();
    const navigate = useNavigate();

    const [service, setService] = useState(null);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchService = async () => {
            try {
                const response = await API.get("/services");
                const selectedService = response.data.services.find(
                    (item) => item._id === serviceId
                );

                if (!selectedService) {
                    setError("Service not found.");
                    return;
                }

                setService(selectedService);
            } catch (err) {
                setError("Unable to load service details.");
            }
        };

        fetchService();
    }, [serviceId]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            await API.post("/appointments", {
                serviceId,
                appointmentDate: date,
                startTime: time
            });

            setSuccess("Your appointment has been booked successfully!");

            setTimeout(() => {
                navigate("/my-bookings");
            }, 1500);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to book appointment. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!service && !error) {
        return <p className="booking-message">Loading service...</p>;
    }

    return (
        <section className="booking-page">
            <div className="booking-card">
                <p className="hero-tag">RESERVE YOUR EXPERIENCE</p>
                <h1>Book Your Appointment</h1>

                {service && (
                    <div className="booking-service">
                        <h2>{service.name}</h2>
                        <p>{service.description}</p>
                        <div className="booking-details">
                            <span>₹{service.price}</span>
                            <span>{service.duration} minutes</span>
                        </div>
                    </div>
                )}

                {error && <p className="error-message">{error}</p>}
                {success && <p className="success-message">{success}</p>}

                {service && (
                    <form onSubmit={handleBooking}>
                        <div className="form-group">
                            <label>Appointment Date</label>
                            <input
                                type="date"
                                value={date}
                                min={new Date().toLocaleDateString("en-CA")}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Start Time</label>
                            <input
                                type="time"
                                value={time}
                                onChange={(e) => setTime(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="primary-btn booking-submit"
                            disabled={loading}
                        >
                            {loading ? "Booking..." : "Confirm Booking"}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
}

export default Booking;
