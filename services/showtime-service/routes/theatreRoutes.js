const express = require('express');
const { getTheatres, createTheatre } = require('../controllers/theatreController');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .get(getTheatres)
    .post(protect, authorize('admin'), createTheatre);

module.exports = router;
