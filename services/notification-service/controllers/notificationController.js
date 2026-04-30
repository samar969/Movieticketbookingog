// @desc    Send email notification (Mock)
// @route   POST /email
// @access  Public (Internal to microservices)
exports.sendEmail = async (req, res) => {
    try {
        const { userId, subject, message } = req.body;

        if (!userId || !subject || !message) {
            return res.status(400).json({ success: false, message: 'Please provide userId, subject, and message' });
        }

        // Mock email sending process
        console.log(`\n========================================`);
        console.log(`📧 EMAIL NOTIFICATION SENT`);
        console.log(`To: User ${userId}`);
        console.log(`Subject: ${subject}`);
        console.log(`Message: ${message}`);
        console.log(`========================================\n`);

        res.status(200).json({ success: true, message: 'Email sent successfully' });
    } catch (error) {
        console.error('Email send error:', error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};
