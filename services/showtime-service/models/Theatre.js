const mongoose = require('mongoose');

const theatreSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a theatre name'],
        trim: true,
        maxlength: [100, 'Name cannot be more than 100 characters']
    },
    location: {
        address: String,
        city: String,
        state: String,
        zipcode: String,
    },
    screens: [{
        name: {
            type: String, // e.g., "Screen 1", "IMAX"
            required: true
        },
        rows: {
            type: Number,
            required: true // e.g., 10 rows
        },
        columns: {
            type: Number,
            required: true // e.g., 20 columns
        }
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Theatre', theatreSchema);
