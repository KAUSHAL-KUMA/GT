import Airplane from '../model/Airplane.js';

// Create a new airplane
export const createAirplane = async (req, res) => {
    try {
        const airplane = new Airplane(req.body);
        const savedAirplane = await airplane.save();
        res.status(201).json({
            success: true,
            message: 'Airplane created successfully',
            data: savedAirplane
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                error: error.message
            });
        }
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Registration number already exists',
                error: error.message
            });
        }
        res.status(500).json({
            success: false,
            message: 'Error creating airplane',
            error: error.message
        });
    }
};

// Get all airplanes
export const getAllAirplanes = async (req, res) => {
    try {
        const airplanes = await Airplane.find();
        res.status(200).json({
            success: true,
            count: airplanes.length,
            data: airplanes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching airplanes',
            error: error.message
        });
    }
};

// Get airplane by ID
export const getAirplaneById = async (req, res) => {
    try {
        const airplane = await Airplane.findById(req.params.id);
        if (!airplane) {
            return res.status(404).json({
                success: false,
                message: 'Airplane not found'
            });
        }
        res.status(200).json({
            success: true,
            data: airplane
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid airplane ID'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Error fetching airplane',
            error: error.message
        });
    }
};

// Update airplane
export const updateAirplane = async (req, res) => {
    try {
        const airplane = await Airplane.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!airplane) {
            return res.status(404).json({
                success: false,
                message: 'Airplane not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Airplane updated successfully',
            data: airplane
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Validation error',
                error: error.message
            });
        }
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid airplane ID'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Error updating airplane',
            error: error.message
        });
    }
};

// Delete airplane
export const deleteAirplane = async (req, res) => {
    try {
        const airplane = await Airplane.findByIdAndDelete(req.params.id);
        if (!airplane) {
            return res.status(404).json({
                success: false,
                message: 'Airplane not found'
            });
        }
        res.status(200).json({
            success: true,
            message: 'Airplane deleted successfully',
            data: airplane
        });
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid airplane ID'
            });
        }
        res.status(500).json({
            success: false,
            message: 'Error deleting airplane',
            error: error.message
        });
    }
};

// Get airplanes by status
export const getAirplanesByStatus = async (req, res) => {
    try {
        const { status } = req.params;
        const airplanes = await Airplane.find({ status });
        res.status(200).json({
            success: true,
            count: airplanes.length,
            data: airplanes
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching airplanes by status',
            error: error.message
        });
    }
};

