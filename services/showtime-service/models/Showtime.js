const mongoose = require('mongoose');

const showtimeSchema = new mongoose.Schema({
    movieId: {
        type: String, // Storing as string since it references Movie Service
        required: [true, 'Please add a valid Movie ID']
    },
    theatreId: {
        type: mongoose.Schema.ObjectId,
        ref: 'Theatre',
        required: [true, 'Please add a valid Theatre ID']
    },
    screenName: {
        type: String,
        required: [true, 'Please specify the screen name']
    },
    startTime: {
        type: Date,
        required: [true, 'Please add a start time']
    },
    endTime: {
        type: Date,
        required: [true, 'Please add an end time']
    },
    price: {
        type: Number,
        required: [true, 'Please add ticket price']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Showtime', showtimeSchema);
