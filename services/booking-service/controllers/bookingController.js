const Booking = require('../models/Booking');

// @desc    Get user bookings
// @route   GET /api/bookings
// @access  Private
exports.getBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user.id }).sort('-createdAt');
        res.status(200).json({ success: true, count: bookings.length, data: bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Get single booking
// @route   GET /api/bookings/:id
// @access  Private
exports.getBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ success: false, message: 'Booking not found' });
        }

        // Ensure user owns booking or is admin
        if (booking.userId.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, message: 'Not authorized' });
        }

        res.status(200).json({ success: true, data: booking });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
exports.createBooking = async (req, res) => {
    try {
        const { showtimeId, seats, totalAmount } = req.body;
        const userId = req.user.id;

        // Verify seats are not already booked for this showtime
        const existingBookings = await Booking.find({
            showtimeId,
            paymentStatus: { $in: ['pending', 'completed'] }
        });

        // Simple collision check
        let isSeatTaken = false;
        for (let booking of existingBookings) {
            for (let bookedSeat of booking.seats) {
                for (let reqSeat of seats) {
                    if (bookedSeat.row === reqSeat.row && bookedSeat.column === reqSeat.column) {
                        isSeatTaken = true;
                        break;
                    }
                }
            }
        }

        if (isSeatTaken) {
            return res.status(400).json({ success: false, message: 'One or more seats are already booked' });
        }

        const booking = await Booking.create({
            userId,
            showtimeId,
            seats,
            totalAmount,
            paymentStatus: 'completed' // In real app, pending until payment gateway success
        });

        // Notify via notification-service (Mocking email send)
        try {
            const notificationUrl = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5005';
            await fetch(`${notificationUrl}/email`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId,
                    subject: 'Booking Confirmation',
                    message: `Your booking for showtime ${showtimeId} is confirmed. Seats: ${seats.length}`
                })
            });
        } catch (err) {
            console.error('Failed to notify notification-service:', err.message);
        }

        res.status(201).json({ success: true, data: booking });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// @desc    Get booked seats for a showtime
// @route   GET /api/bookings/showtime/:showtimeId/seats
// @access  Public
exports.getBookedSeats = async (req, res) => {
    try {
        const bookings = await Booking.find({
            showtimeId: req.params.showtimeId,
            paymentStatus: { $in: ['pending', 'completed'] }
        });

        let bookedSeats = [];
        bookings.forEach(b => {
             bookedSeats = bookedSeats.concat(b.seats);
        });

        res.status(200).json({ success: true, count: bookedSeats.length, data: bookedSeats });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
