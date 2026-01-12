const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');

// Middleware to verify token
const auth = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ message: 'No token, authorization denied' });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded.id;
        next();
    } catch (err) {
        res.status(401).json({ message: 'Token is not valid' });
    }
};

// Create booking
router.post('/', auth, async (req, res) => {
    try {
        const { trainId, passengerName, age, gender, journeyDate, ticketType, fare } = req.body;

        // Generate a random seat number
        const seatNumber = Math.floor(Math.random() * 72) + 1 + ['UB', 'MB', 'LB', 'SL', 'SU'][Math.floor(Math.random() * 5)];

        const booking = new Booking({
            user: req.user,
            train: trainId,
            passengerName,
            age,
            gender,
            journeyDate,
            ticketType,
            fare,
            seatNumber
        });

        await booking.save();
        res.status(201).json(booking);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Get user bookings
router.get('/my-bookings', auth, async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user }).populate('train');
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
