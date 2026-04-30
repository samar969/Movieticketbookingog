require('dotenv').config({ path: '../../.env' });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI_BOOKING || 'mongodb://127.0.0.1:27017/movie_booking_booking')
    .then(() => console.log('✅ Booking Service connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const bookingRoutes = require('./routes/bookingRoutes');
app.use('/', bookingRoutes);

app.get('/health', (req, res) => res.json({ status: 'Booking Service Running' }));

const PORT = 5004;
app.listen(PORT, () => {
    console.log(`🚀 Booking Service running on port ${PORT}`);
});
