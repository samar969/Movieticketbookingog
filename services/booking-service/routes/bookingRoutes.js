const express = require('express');
const { getBookings, getBooking, createBooking, getBookedSeats } = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(protect, getBookings)
    .post(protect, createBooking);

router.route('/showtime/:showtimeId/seats')
    .get(getBookedSeats);

router.route('/:id')
    .get(protect, getBooking);

module.exports = router;
