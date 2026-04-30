const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: {
        type: String, // from user-service
        required: [true, 'Please add a User ID']
    },
    showtimeId: {
        type: String, // from showtime-service
        required: [true, 'Please add a Showtime ID']
    },
    seats: [{
        row: {
            type: Number,
            required: true
        },
        column: {
            type: Number,
            required: true
        }
    }],
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    paymentId: {
        type: String // Stripe or other gateway ID
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Booking', bookingSchema);
