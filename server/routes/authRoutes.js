
const express = require("express");

const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected customer profile
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
});

// Admin-only profile
router.get("/admin-profile", protect, adminOnly, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome Admin!",
        user: req.user
    });
});

module.exports = router;
