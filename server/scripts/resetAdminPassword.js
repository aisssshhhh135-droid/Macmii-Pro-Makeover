
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const connectDB = require("../config/db");
const User = require("../models/User");

const resetAdminPassword = async () => {
    try {
        await connectDB();

        const admin = await User.findOne({
            email: process.env.ADMIN_EMAIL.toLowerCase()
        });

        if (!admin || admin.role !== "admin") {
            console.log("Admin account not found.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            10
        );

        admin.password = hashedPassword;
        await admin.save();

        console.log("Admin password updated successfully!");

    } catch (error) {
        console.error("Password reset failed:", error.message);
    } finally {
        await mongoose.connection.close();
    }
};

resetAdminPassword();
