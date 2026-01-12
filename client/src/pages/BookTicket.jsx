import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const BookTicket = () => {
    const { trainId } = useParams();
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const ticketClass = searchParams.get('class');
    const fare = searchParams.get('fare');
    const date = searchParams.get('date');

    const [train, setTrain] = useState(null);
    const [formData, setFormData] = useState({
        passengerName: '',
        age: '',
        gender: 'Male'
    });
    const [bookingStatus, setBookingStatus] = useState('idle');
    const [bookingDetails, setBookingDetails] = useState(null);

    useEffect(() => {
        const fetchTrain = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/trains/search?trainId=${trainId}`);
                setTrain(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchTrain();
    }, [trainId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setBookingStatus('loading');
        try {
            const token = localStorage.getItem('token');
            const res = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/bookings`, {
                trainId,
                passengerName: formData.passengerName,
                age: parseInt(formData.age),
                gender: formData.gender,
                journeyDate: date,
                ticketType: ticketClass,
                fare: parseInt(fare)
            }, {
                headers: { 'x-auth-token': token }
            });
            setBookingDetails(res.data);
            setBookingStatus('success');
        } catch (err) {
            console.error(err);
            setBookingStatus('error');
        }
    };

    if (bookingStatus === 'success') {
        return (
            <div className="container section-padding animate-fade">
                <div className="card text-center" style={{ maxWidth: '500px', margin: '0 auto' }}>
                    <div style={{ color: '#10b981', fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>Booking Confirmed!</div>
                    <p className="mb-8">Your ticket has been booked successfully.</p>

                    <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', textAlign: 'left', marginBottom: '2rem' }}>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Passenger Name</label>
                            <div style={{ fontWeight: '600' }}>{bookingDetails.passengerName}</div>
                        </div>
                        <div style={{ marginBottom: '1rem' }}>
                            <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Seat Number</label>
                            <div style={{ fontWeight: '600', color: '#2563eb' }}>{bookingDetails.seatNumber}</div>
                        </div>
                        <div>
                            <label style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Total Fare</label>
                            <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>₹{bookingDetails.fare}</div>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button onClick={() => navigate('/my-bookings')} className="btn btn-primary">My Bookings</button>
                        <button onClick={() => navigate('/')} className="btn btn-secondary">Home</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="container section-padding animate-fade">
            <Link to={-1} style={{ textDecoration: 'none', color: '#64748b', fontWeight: '500', marginBottom: '2rem', display: 'inline-block' }}>← Back to selection</Link>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div className="card">
                    <h3 className="mb-6">Passenger Details</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                required
                                placeholder="Ex: John Doe"
                                value={formData.passengerName}
                                onChange={(e) => setFormData({ ...formData, passengerName: e.target.value })}
                            />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label>Age</label>
                                <input
                                    type="number"
                                    required
                                    placeholder="Age"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label>Gender</label>
                                <select
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={bookingStatus === 'loading'}
                            className="btn btn-primary w-full mt-4"
                            style={{ padding: '1rem' }}
                        >
                            {bookingStatus === 'loading' ? 'Confirming...' : 'Confirm Booking'}
                        </button>
                    </form>
                </div>

                <div>
                    <div className="card" style={{ background: '#1e293b', color: 'white' }}>
                        <h3 style={{ borderBottom: '1px solid #334155', paddingBottom: '1rem', color: 'white' }}>Fare Summary</h3>
                        <div style={{ marginTop: '1.5rem', display: 'grid', gap: '1rem' }}>
                            <div className="flex justify-between">
                                <span style={{ color: '#94a3b8' }}>Ticket Fare</span>
                                <span>₹{fare}</span>
                            </div>
                            <div className="flex justify-between">
                                <span style={{ color: '#94a3b8' }}>Service Fee</span>
                                <span>₹0</span>
                            </div>
                            <div className="flex justify-between" style={{ borderTop: '1px solid #334155', paddingTop: '1rem', marginTop: '1rem' }}>
                                <span style={{ fontWeight: '600' }}>Total Amount</span>
                                <span style={{ fontWeight: '700', fontSize: '1.25rem', color: '#60a5fa' }}>₹{fare}</span>
                            </div>
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f0f9ff', borderRadius: '8px', border: '1px solid #e0f2fe', color: '#0369a1', fontSize: '0.875rem' }}>
                        Confirmed ticket will be sent to your registered email address instantly after booking.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookTicket;
