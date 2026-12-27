
import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/Dashboard.css";

const initialForm = {
    name: "",
    description: "",
    category: "Saree Draping",
    price: "",
    duration: "",
    image: ""
};

function AdminDashboard() {
    const [activeTab, setActiveTab] = useState("appointments");
    const [appointments, setAppointments] = useState([]);
    const [services, setServices] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchAppointments = async () => {
        try {
            const response = await API.get("/appointments/admin/all");
            setAppointments(response.data.appointments || []);
        } catch (err) {
            setError("Unable to load appointments.");
        }
    };

    const fetchServices = async () => {
        try {
            const response = await API.get("/services");
            setServices(response.data.services || []);
        } catch (err) {
            setError("Unable to load services.");
        }
    };

    useEffect(() => {
        const loadDashboard = async () => {
            await Promise.all([fetchAppointments(), fetchServices()]);
            setLoading(false);
        };

        loadDashboard();
    }, []);

    const updateStatus = async (id, status) => {
        setError("");
        setMessage("");

        try {
            await API.patch(`/appointments/admin/${id}/status`, {
                status
            });

            setMessage(`Appointment ${status} successfully.`);
            await fetchAppointments();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update appointment status."
            );
        }
    };

    const handleInput = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleServiceSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        const serviceData = {
            ...form,
            price: Number(form.price),
            duration: Number(form.duration)
        };

        try {
            if (editingId) {
                await API.put(`/services/${editingId}`, serviceData);
                setMessage("Service updated successfully.");
            } else {
                await API.post("/services", serviceData);
                setMessage("Service added successfully.");
            }

            setForm(initialForm);
            setEditingId(null);
            await fetchServices();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save service."
            );
        }
    };

    const editService = (service) => {
        setForm({
            name: service.name,
            description: service.description,
            category: service.category,
            price: service.price,
            duration: service.duration,
            image: service.image || ""
        });

        setEditingId(service._id);
        setError("");
        setMessage("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const deleteService = async (id) => {
        if (!window.confirm("Are you sure you want to delete this service?")) {
            return;
        }

        setError("");
        setMessage("");

        try {
            await API.delete(`/services/${id}`);
            setMessage("Service deleted successfully.");
            await fetchServices();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete service."
            );
        }
    };

    const cancelEdit = () => {
        setForm(initialForm);
        setEditingId(null);
        setError("");
        setMessage("");
    };

    if (loading) {
        return <p className="dashboard-message">Loading dashboard...</p>;
    }

    return (
        <section className="section dashboard-page">
            <div className="container">
                <p className="hero-tag">MANAGEMENT PANEL</p>
                <h1 className="section-title">Admin Dashboard</h1>
                <p className="section-description">
                    Manage appointments and beauty services.
                </p>

                <div className="admin-tabs">
                    <button
                        className={activeTab === "appointments" ? "active-tab" : ""}
                        onClick={() => {
                            setActiveTab("appointments");
                            setError("");
                            setMessage("");
                        }}
                    >
                        Appointments ({appointments.length})
                    </button>

                    <button
                        className={activeTab === "services" ? "active-tab" : ""}
                        onClick={() => {
                            setActiveTab("services");
                            setError("");
                            setMessage("");
                        }}
                    >
                        Manage Services ({services.length})
                    </button>
                </div>

                {error && <p className="error-message admin-alert">{error}</p>}
                {message && (
                    <p className="success-message admin-alert">{message}</p>
                )}

                {activeTab === "appointments" && (
                    <div>
                        <h2 className="admin-section-heading">
                            Customer Appointments
                        </h2>

                        {appointments.length === 0 ? (
                            <p className="empty-state">No appointments found.</p>
                        ) : (
                            <div className="admin-list">
                                {appointments.map((booking) => (
                                    <div className="admin-item" key={booking._id}>
                                        <div className="admin-item-info">
                                            <h3>
                                                {booking.service?.name || "Service unavailable"}
                                            </h3>

                                            <p>
                                                Customer: {booking.user?.name || "Unknown"}
                                            </p>

                                            <p>
                                                Email: {booking.user?.email || "N/A"}
                                            </p>

                                            <p>
                                                Date: {new Date(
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

                                        <div className="admin-item-actions">
                                            <span className={`status status-${booking.status}`}>
                                                {booking.status}
                                            </span>

                                            {booking.status === "pending" && (
                                                <>
                                                    <button
                                                        className="admin-action confirm-action"
                                                        onClick={() => updateStatus(
                                                            booking._id,
                                                            "confirmed"
                                                        )}
                                                    >
                                                        Confirm
                                                    </button>

                                                    <button
                                                        className="admin-action reject-action"
                                                        onClick={() => updateStatus(
                                                            booking._id,
                                                            "rejected"
                                                        )}
                                                    >
                                                        Reject
                                                    </button>
                                                </>
                                            )}

                                            {booking.status === "confirmed" && (
                                                <button
                                                    className="admin-action confirm-action"
                                                    onClick={() => updateStatus(
                                                        booking._id,
                                                        "completed"
                                                    )}
                                                >
                                                    Mark Completed
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === "services" && (
                    <div>
                        <h2 className="admin-section-heading">
                            {editingId ? "Edit Service" : "Add New Service"}
                        </h2>

                        <form
                            className="service-admin-form"
                            onSubmit={handleServiceSubmit}
                        >
                            <div className="form-group">
                                <label>Service Name</label>
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleInput}
                                    placeholder="Enter service name"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    name="description"
                                    value={form.description}
                                    onChange={handleInput}
                                    placeholder="Describe the service"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Category</label>
                                <select
                                    name="category"
                                    value={form.category}
                                    onChange={handleInput}
                                >
                                    <option value="Saree Draping">Saree Draping</option>
                                    <option value="Saree Pre-Pleating">Saree Pre-Pleating</option>
                                    <option value="Hair Styling">Hair Styling</option>
                                    <option value="Makeover Packages">Makeover Packages</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={form.price}
                                    onChange={handleInput}
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Duration (minutes)</label>
                                <input
                                    type="number"
                                    name="duration"
                                    value={form.duration}
                                    onChange={handleInput}
                                    min="1"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Image URL (optional)</label>
                                <input
                                    type="url"
                                    name="image"
                                    value={form.image}
                                    onChange={handleInput}
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <button className="primary-btn" type="submit">
                                {editingId ? "Update Service" : "Add Service"}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="secondary-btn admin-cancel-edit"
                                    onClick={cancelEdit}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </form>

                        <h2 className="admin-section-heading">
                            Existing Services
                        </h2>

                        {services.length === 0 ? (
                            <p className="empty-state">No active services found.</p>
                        ) : (
                            <div className="admin-list">
                                {services.map((service) => (
                                    <div className="admin-item" key={service._id}>
                                        <div className="admin-item-info">
                                            <h3>{service.name}</h3>
                                            <p>{service.category}</p>
                                            <p>₹{service.price} · {service.duration} minutes</p>
                                        </div>

                                        <div className="admin-item-actions">
                                            <button
                                                className="admin-action confirm-action"
                                                onClick={() => editService(service)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="admin-action reject-action"
                                                onClick={() => deleteService(service._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}

export default AdminDashboard;
