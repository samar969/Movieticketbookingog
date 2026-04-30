const Theatre = require('../models/Theatre');

// @desc    Get all theatres
// @route   GET /api/theatres
// @access  Public
exports.getTheatres = async (req, res) => {
    try {
        const theatres = await Theatre.find();
        res.status(200).json({ success: true, count: theatres.length, data: theatres });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Create a theatre
// @route   POST /api/theatres
// @access  Private (Admin)
exports.createTheatre = async (req, res) => {
    try {
        const theatre = await Theatre.create(req.body);
        res.status(201).json({ success: true, data: theatre });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
