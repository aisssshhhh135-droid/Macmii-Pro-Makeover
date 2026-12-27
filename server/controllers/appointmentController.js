
const Appointment = require("../models/Appointment");
const Service = require("../models/Service");

// Convert HH:MM into minutes
const timeToMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
};

// Convert minutes into HH:MM
const minutesToTime = (totalMinutes) => {
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
};

// CREATE APPOINTMENT
const createAppointment = async (req, res) => {
    try {
        const { serviceId, appointmentDate, startTime } = req.body;

        if (!serviceId || !appointmentDate || !startTime) {
            return res.status(400).json({
                success: false,
                message: "Please provide service, date and start time"
            });
        }

        if (!/^\d{4}-\d{2}-\d{2}$/.test(appointmentDate)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment date"
            });
        }

        const date = new Date(`${appointmentDate}T00:00:00.000Z`);

        if (
            Number.isNaN(date.getTime()) ||
            date.toISOString().slice(0, 10) !== appointmentDate
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment date"
            });
        }

        if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(startTime)) {
            return res.status(400).json({
                success: false,
                message: "Invalid start time. Use HH:MM format."
            });
        }

        const today = new Date();
        const todayString = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        if (appointmentDate < todayString) {
            return res.status(400).json({
                success: false,
                message: "Cannot book an appointment in the past"
            });
        }

        const service = await Service.findOne({
            _id: serviceId,
            isActive: true
        });

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found or unavailable"
            });
        }

        const startMinutes = timeToMinutes(startTime);
        const endMinutes = startMinutes + service.duration;

        if (endMinutes > 24 * 60) {
            return res.status(400).json({
                success: false,
                message: "Appointment cannot extend beyond midnight"
            });
        }

        const endTime = minutesToTime(endMinutes);

        const dayStart = new Date(`${appointmentDate}T00:00:00.000Z`);
        const dayEnd = new Date(`${appointmentDate}T23:59:59.999Z`);

        const overlappingAppointment = await Appointment.findOne({
            appointmentDate: { $gte: dayStart, $lte: dayEnd },
            status: { $in: ["pending", "confirmed"] },
            startTime: { $lt: endTime },
            endTime: { $gt: startTime }
        });

        if (overlappingAppointment) {
            return res.status(409).json({
                success: false,
                message: "This time slot is already booked. Please choose another time."
            });
        }

        const appointment = await Appointment.create({
            user: req.user._id,
            service: service._id,
            appointmentDate: dayStart,
            startTime,
            endTime,
            status: "pending"
        });

        res.status(201).json({
            success: true,
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        console.error("Booking error:", error.message);

        res.status(500).json({
            success: false,
            message: "Failed to book appointment"
        });
    }
};

// GET CUSTOMER'S APPOINTMENTS
const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            user: req.user._id
        })
            .populate("service")
            .sort({ appointmentDate: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve appointments"
        });
    }
};

// CANCEL CUSTOMER'S APPOINTMENT
const cancelAppointment = async (req, res) => {
    try {
        const appointment = await Appointment.findOne({
            _id: req.params.id,
            user: req.user._id
        });

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (!["pending", "confirmed"].includes(appointment.status)) {
            return res.status(400).json({
                success: false,
                message: "This appointment cannot be cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.status(200).json({
            success: true,
            message: "Appointment cancelled successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to cancel appointment"
        });
    }
};

// ADMIN: GET ALL APPOINTMENTS
const getAllAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find()
            .populate("user", "name email")
            .populate("service", "name category price duration")
            .sort({ appointmentDate: -1 });

        res.status(200).json({
            success: true,
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve all appointments"
        });
    }
};

// ADMIN: UPDATE APPOINTMENT STATUS
const updateAppointmentStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = [
            "confirmed",
            "rejected",
            "completed"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid appointment status"
            });
        }

        const appointment = await Appointment.findById(req.params.id);

        if (!appointment) {
            return res.status(404).json({
                success: false,
                message: "Appointment not found"
            });
        }

        if (status === "completed" && appointment.status !== "confirmed") {
            return res.status(400).json({
                success: false,
                message: "Only confirmed appointments can be completed"
            });
        }

        if (!["pending", "confirmed"].includes(appointment.status)) {
            return res.status(400).json({
                success: false,
                message: "This appointment status cannot be changed"
            });
        }

        appointment.status = status;
        await appointment.save();

        res.status(200).json({
            success: true,
            message: `Appointment ${status} successfully`,
            appointment
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update appointment status"
        });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    cancelAppointment,
    getAllAppointments,
    updateAppointmentStatus
};
