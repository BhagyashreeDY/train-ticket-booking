const mongoose = require('mongoose');

const trainSchema = new mongoose.Schema({
    trainNumber: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    source: { type: String, required: true },
    destination: { type: String, required: true },
    departureTime: { type: String, required: true },
    arrivalTime: { type: String, required: true },
    duration: { type: String, required: true },
    runsOn: { type: [String], default: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] },
    classes: [{
        type: { type: String, required: true }, // e.g., SL, 3A, 2A, 1A
        price: { type: Number, required: true },
        available: { type: Number, required: true }
    }]
}, { timestamps: true });

module.exports = mongoose.model('Train', trainSchema);
