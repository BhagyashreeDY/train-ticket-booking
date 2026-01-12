const express = require('express');
const router = express.Router();
const Train = require('../models/Train');

// Get all unique stations
router.get('/stations', async (req, res) => {
    try {
        const sources = await Train.distinct('source');
        const destinations = await Train.distinct('destination');
        const stations = [...new Set([...sources, ...destinations])];
        res.json(stations);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Search trains
router.get('/search', async (req, res) => {
    try {
        const { source, destination, date, trainId } = req.query;
        if (trainId) {
            const train = await Train.findById(trainId);
            return res.json(train);
        }
        // Simple search for now, could add date filtering if trains had specific dates
        const trains = await Train.find({ source, destination });
        res.json(trains);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
