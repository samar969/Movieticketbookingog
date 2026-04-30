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
mongoose.connect(process.env.MONGO_URI_MOVIE || 'mongodb://127.0.0.1:27017/movie_booking_movie')
    .then(() => console.log('✅ Movie Service connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const movieRoutes = require('./routes/movieRoutes');
app.use('/', movieRoutes);

app.get('/health', (req, res) => res.json({ status: 'Movie Service Running' }));

const PORT = 5002;
app.listen(PORT, () => {
    console.log(`🚀 Movie Service running on port ${PORT}`);
});
