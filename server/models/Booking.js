const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    train: { type: mongoose.Schema.Types.ObjectId, ref: 'Train', required: true },
    passengerName: { type: String, required: true },
    age: { type: Number, required: true },
    gender: { type: String, required: true },
    journeyDate: { type: Date, required: true },
    ticketType: { type: String, required: true },
    fare: { type: Number, required: true },
    status: { type: String, default: 'Confirmed' },
    seatNumber: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
