require('dotenv').config();
const mongoose = require('mongoose');
const Train = require('./models/Train');

const trains = [
    {
        trainNumber: '12301',
        name: 'Rajdhani Express',
        source: 'New Delhi',
        destination: 'Howrah',
        departureTime: '16:55',
        arrivalTime: '09:50',
        duration: '16h 55m',
        classes: [
            { type: '1A', price: 4500, available: 10 },
            { type: '2A', price: 3200, available: 20 },
            { type: '3A', price: 2100, available: 45 }
        ]
    },
    {
        trainNumber: '12951',
        name: 'Mumbai Rajdhani',
        source: 'Mumbai Central',
        destination: 'New Delhi',
        departureTime: '17:00',
        arrivalTime: '08:32',
        duration: '15h 32m',
        classes: [
            { type: '1A', price: 4800, available: 5 },
            { type: '2A', price: 3500, available: 15 },
            { type: '3A', price: 2300, available: 40 }
        ]
    },
    {
        trainNumber: '22436',
        name: 'Vande Bharat Express',
        source: 'New Delhi',
        destination: 'Varanasi',
        departureTime: '06:00',
        arrivalTime: '14:00',
        duration: '8h 00m',
        classes: [
            { type: 'CC', price: 1800, available: 60 },
            { type: 'EC', price: 3200, available: 20 }
        ]
    },
    {
        trainNumber: '12002',
        name: 'Shatabdi Express',
        source: 'New Delhi',
        destination: 'Bhopal',
        departureTime: '06:00',
        arrivalTime: '14:25',
        duration: '8h 25m',
        classes: [
            { type: 'CC', price: 1200, available: 70 },
            { type: 'EC', price: 2400, available: 15 }
        ]
    },
    {
        trainNumber: '12626',
        name: 'Kerala Express',
        source: 'New Delhi',
        destination: 'Thiruvananthapuram',
        departureTime: '11:25',
        arrivalTime: '14:20',
        duration: '50h 55m',
        classes: [
            { type: '2A', price: 3800, available: 12 },
            { type: '3A', price: 2600, available: 35 },
            { type: 'SL', price: 950, available: 120 }
        ]
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding');
        await Train.deleteMany({});
        await Train.insertMany(trains);
        console.log('Data seeded successfully');
        process.exit();
    } catch (err) {
        console.error('Error seeding data:', err);
        process.exit(1);
    }
};

seedDB();
