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
mongoose.connect(process.env.MONGO_URI_USER || 'mongodb://127.0.0.1:27017/movie_booking_user')
    .then(() => console.log('✅ User Service connected to MongoDB'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes
const authRoutes = require('./routes/authRoutes');
app.use('/', authRoutes);

app.get('/health', (req, res) => res.json({ status: 'User Service Running' }));

const PORT = 5001;
app.listen(PORT, () => {
    console.log(`🚀 User Service running on port ${PORT}`);
});
