import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const MyBookings = () => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/bookings/my-bookings`, {
                    headers: { 'x-auth-token': token }
                });
                setBookings(res.data.reverse());
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    if (loading) return <div className="container section-padding text-center">Loading...</div>;

    return (
        <div className="container section-padding animate-fade">
            <div className="flex items-center justify-between mb-8">
                <h2>My Bookings</h2>
                <span style={{ fontSize: '0.875rem', color: '#64748b' }}>{bookings.length} Tickets Found</span>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {bookings.length === 0 ? (
                    <div className="card text-center">
                        <p className="mb-4">No bookings found.</p>
                        <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>Search Trains</Link>
                    </div>
                ) : (
                    bookings.map((booking) => (
                        <div key={booking._id} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem', marginBottom: '1rem' }}>
                                <div>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase' }}>PNR: {booking._id.slice(-8).toUpperCase()}</span>
                                    <h3 style={{ margin: '0.25rem 0' }}>{booking.train?.name}</h3>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span style={{ color: '#10b981', fontWeight: '700', fontSize: '0.875rem' }}>{booking.status}</span>
                                    <div style={{ fontSize: '0.875rem', color: '#64748b' }}>{new Date(booking.journeyDate).toLocaleDateString()}</div>
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                                <div>
                                    <label style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Route</label>
                                    <p style={{ color: '#1e293b', fontWeight: '600' }}>{booking.train?.source} → {booking.train?.destination}</p>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Seat & Class</label>
                                    <p style={{ color: '#1e293b', fontWeight: '600' }}>{booking.seatNumber} ({booking.ticketType})</p>
                                </div>
                                <div>
                                    <label style={{ fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.25rem' }}>Passenger</label>
                                    <p style={{ color: '#1e293b', fontWeight: '600' }}>{booking.passengerName}</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', textAlign: 'right' }}>
                                <span style={{ fontSize: '1.125rem', fontWeight: '700' }}>₹{booking.fare}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyBookings;
