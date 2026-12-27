
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "../styles/Services.css";

function Services() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const response = await API.get("/services");
                setServices(response.data.services);
            } catch (err) {
                setError("Unable to load services. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    if (loading) {
        return <p className="services-message">Loading services...</p>;
    }

    if (error) {
        return <p className="services-message error-message">{error}</p>;
    }

    return (
        <section className="section services-page">
            <div className="container">
                <p className="hero-tag">WHAT WE OFFER</p>

                <h1 className="section-title">Our Beauty Services</h1>

                <p className="section-description">
                    Discover our professional styling services for
                    your special moments.
                </p>

                {services.length === 0 ? (
                    <p className="services-message">
                        No services are currently available.
                    </p>
                ) : (
                    <div className="services-grid">
                        {services.map((service) => (
                            <div className="service-card" key={service._id}>
                                <div className="service-image">
                                    {service.image ? (
                                        <img
                                            src={service.image}
                                            alt={service.name}
                                        />
                                    ) : (
                                        <div className="service-placeholder">
                                            ✨
                                        </div>
                                    )}
                                </div>

                                <div className="service-info">
                                    <span className="service-category">
                                        {service.category}
                                    </span>

                                    <h2>{service.name}</h2>

                                    <p>{service.description}</p>

                                    <div className="service-details">
                                        <span>₹{service.price}</span>
                                        <span>{service.duration} minutes</span>
                                    </div>

                                    <Link
                                        to={`/booking/${service._id}`}
                                        className="primary-btn service-book-btn"
                                    >
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Services;
