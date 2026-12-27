
const Service = require("../models/Service");

// GET ALL ACTIVE SERVICES (PUBLIC)
const getServices = async (req, res) => {
    try {
        const services = await Service.find({ isActive: true });

        res.status(200).json({
            success: true,
            count: services.length,
            services
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch services"
        });
    }
};

// ADD NEW SERVICE (ADMIN)
const createService = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            price,
            duration,
            image
        } = req.body;

        if (
            !name ||
            !description ||
            !category ||
            price === undefined ||
            duration === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required service details"
            });
        }

        const service = await Service.create({
            name,
            description,
            category,
            price,
            duration,
            image
        });

        res.status(201).json({
            success: true,
            message: "Service created successfully",
            service
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE SERVICE (ADMIN)
const updateService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found"
            });
        }

        const {
            name,
            description,
            category,
            price,
            duration,
            image,
            isActive
        } = req.body;

        if (name !== undefined) service.name = name;
        if (description !== undefined) service.description = description;
        if (category !== undefined) service.category = category;
        if (price !== undefined) service.price = price;
        if (duration !== undefined) service.duration = duration;
        if (image !== undefined) service.image = image;
        if (isActive !== undefined) service.isActive = isActive;

        await service.save();

        res.status(200).json({
            success: true,
            message: "Service updated successfully",
            service
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// DELETE SERVICE (ADMIN)
// Soft delete: service is deactivated, not permanently erased.
const deleteService = async (req, res) => {
    try {
        const service = await Service.findById(req.params.id);

        if (!service) {
            return res.status(404).json({
                success: false,
                message: "Service not found"
            });
        }

        service.isActive = false;
        await service.save();

        res.status(200).json({
            success: true,
            message: "Service deactivated successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to deactivate service"
        });
    }
};

module.exports = {
    getServices,
    createService,
    updateService,
    deleteService
};
