
const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "Saree Draping",
            "Saree Pre-Pleating",
            "Hair Styling",
            "Makeover Packages"
        ],
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    duration: {
        type: Number,
        required: true,
        min: 1
    },

    image: {
        type: String,
        default: ""
    },

    isActive: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Service", serviceSchema);
