require('dotenv').config({ path: '../../.env' });
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
const notificationRoutes = require('./routes/notificationRoutes');
app.use('/', notificationRoutes);

app.get('/health', (req, res) => res.json({ status: 'Notification Service Running' }));

// Simulate Email Sending Endpoint
app.post('/api/notifications/email', (req, res) => {
    const { to, subject, body } = req.body;
    console.log(`\n📧 [EMAIL MOCK] Sending email to: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}\n`);
    res.json({ success: true, message: 'Email sent successfully via mock service' });
});

const PORT = 5005;
app.listen(PORT, () => {
    console.log(`🚀 Notification Service running on port ${PORT}`);
});
