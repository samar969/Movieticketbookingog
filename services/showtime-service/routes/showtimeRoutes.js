const express = require('express');
const { getShowtimes, getShowtime, createShowtime } = require('../controllers/showtimeController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(getShowtimes)
    .post(protect, authorize('admin'), createShowtime);

router.route('/:id')
    .get(getShowtime);

module.exports = router;
