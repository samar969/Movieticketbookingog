const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a movie title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        required: [true, 'Please add a description']
    },
    genre: {
        type: [String],
        required: [true, 'Please add genres']
    },
    duration: {
        type: Number,
        required: [true, 'Please add duration in minutes']
    },
    language: {
        type: String,
        required: [true, 'Please add a language']
    },
    releaseDate: {
        type: Date,
        required: true
    },
    posterUrl: {
        type: String,
        default: 'no-photo.jpg'
    },
    trailerUrl: {
        type: String
    },
    rating: {
        type: Number,
        min: [1, 'Rating must be at least 1'],
        max: [10, 'Rating cannot be more than 10']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Movie', movieSchema);
