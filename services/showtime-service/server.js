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
mongoose.connect(process.env.MONGO_URI_SHOWTIME || 'mongodb://127.0.0.1:27017/movie_booking_showtime')
    .then(() => console.log('✅ Showtime Service connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const theatreRoutes = require('./routes/theatreRoutes');
const showtimeRoutes = require('./routes/showtimeRoutes');

app.use('/theatres', theatreRoutes); // Handled by gateway as /api/theatres
app.use('/', showtimeRoutes); // Handled by gateway as /api/showtimes

app.get('/health', (req, res) => res.json({ status: 'Showtime Service Running' }));

const PORT = 5003;
app.listen(PORT, () => {
    console.log(`🚀 Showtime Service running on port ${PORT}`);
});
