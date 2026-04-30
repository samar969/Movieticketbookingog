const Showtime = require('../models/Showtime');

// @desc    Get all showtimes (can filter by movieId or theatreId)
// @route   GET /api/showtimes
// @access  Public
exports.getShowtimes = async (req, res) => {
    try {
        let query;

        // Copy req.query
        const reqQuery = { ...req.query };

        // Fields to exclude from filtering
        const removeFields = ['select', 'sort'];
        removeFields.forEach(param => delete reqQuery[param]);

        // Finding resource (populate theatre)
        query = Showtime.find(reqQuery).populate({
            path: 'theatreId',
            select: 'name location screens'
        });

        // Executing query
        const showtimes = await query;

        res.status(200).json({ success: true, count: showtimes.length, data: showtimes });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get single showtime
// @route   GET /api/showtimes/:id
// @access  Public
exports.getShowtime = async (req, res) => {
    try {
        const showtime = await Showtime.findById(req.params.id).populate('theatreId');
        if (!showtime) {
            return res.status(404).json({ success: false, message: 'Showtime not found' });
        }
        res.status(200).json({ success: true, data: showtime });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Create a showtime
// @route   POST /api/showtimes
// @access  Private (Admin)
exports.createShowtime = async (req, res) => {
    try {
        const showtime = await Showtime.create(req.body);
        res.status(201).json({ success: true, data: showtime });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};
