
const express = require("express");
const router = express.Router();

const {
    createAppointment,
    getMyAppointments,
    cancelAppointment,
    getAllAppointments,
    updateAppointmentStatus
} = require("../controllers/appointmentController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// Customer routes
router.post("/", protect, createAppointment);
router.get("/my", protect, getMyAppointments);
router.patch("/:id/cancel", protect, cancelAppointment);

// Admin routes
router.get("/admin/all", protect, adminOnly, getAllAppointments);
router.patch("/admin/:id/status", protect, adminOnly, updateAppointmentStatus);

module.exports = router;
