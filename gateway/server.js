require('dotenv').config({ path: '../.env' });
const express = require('express');
const proxy = require('express-http-proxy');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();

app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Define microservices mapping
const services = {
    user: process.env.USER_SERVICE_URL || 'http://localhost:5001',
    movie: process.env.MOVIE_SERVICE_URL || 'http://localhost:5002',
    showtime: process.env.SHOWTIME_SERVICE_URL || 'http://localhost:5003',
    booking: process.env.BOOKING_SERVICE_URL || 'http://localhost:5004',
    notification: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:5005',
};

// Route traffic to corresponding services
app.use('/api/users', proxy(services.user));
app.use('/api/movies', proxy(services.movie));
app.use('/api/showtimes', proxy(services.showtime));
app.use('/api/theatres', proxy(services.showtime)); // Hosted in showtime service
app.use('/api/seats', proxy(services.showtime)); // Hosted in showtime service
app.use('/api/bookings', proxy(services.booking));
app.use('/api/notifications', proxy(services.notification));

// Health Check
app.get('/health', (req, res) => {
    res.json({ status: 'Gateway is running', services });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Gateway Proxy Server running on port ${PORT}`);
});
