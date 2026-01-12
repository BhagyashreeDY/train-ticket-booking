import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const SearchResults = () => {
    const [trains, setTrains] = useState([]);
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const source = searchParams.get('source');
    const destination = searchParams.get('destination');
    const date = searchParams.get('date');

    useEffect(() => {
        const fetchTrains = async () => {
            try {
                setLoading(true);
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/trains/search?source=${source}&destination=${destination}&date=${date}`);
                setTrains(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        if (source && destination) fetchTrains();
    }, [source, destination, date]);

    if (loading) return <div className="container section-padding text-center">Finding trains...</div>;

    return (
        <div className="container section-padding animate-fade">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2>Trains from {source} to {destination}</h2>
                    <p>{new Date(date).toLocaleDateString()} • {trains.length} available</p>
                </div>
                <button onClick={() => navigate('/')} className="btn btn-secondary">Change Search</button>
            </div>

            <div style={{ display: 'grid', gap: '1.5rem' }}>
                {trains.length === 0 ? (
                    <div className="card text-center">
                        <p>No trains found for this route.</p>
                    </div>
                ) : (
                    trains.map((train) => (
                        <div key={train._id} className="card" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '1rem' }}>
                                <div>
                                    <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#6366f1' }}>{train.trainNumber}</span>
                                    <h3 style={{ margin: '0' }}>{train.name}</h3>
                                </div>
                                <div style={{ display: 'flex', gap: '2rem', textAlign: 'center' }}>
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>{train.departureTime}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{train.source}</div>
                                    </div>
                                    <div style={{ color: '#cbd5e1', paddingTop: '0.5rem' }}>→</div>
                                    <div>
                                        <div style={{ fontWeight: '700', fontSize: '1.125rem' }}>{train.arrivalTime}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{train.destination}</div>
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
                                {train.classes.map(cls => (
                                    <button
                                        key={cls.type}
                                        onClick={() => navigate(`/book/${train._id}?class=${cls.type}&fare=${cls.price}&date=${date}`)}
                                        style={{
                                            flex: '1',
                                            minWidth: '120px',
                                            padding: '1rem',
                                            border: '1px solid #e2e8f0',
                                            borderRadius: '8px',
                                            background: 'white',
                                            textAlign: 'left',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        <div style={{ fontSize: '0.75rem', fontWeight: '600', color: '#64748b' }}>{cls.type}</div>
                                        <div style={{ fontWeight: '700', fontSize: '1.25rem', margin: '0.25rem 0' }}>₹{cls.price}</div>
                                        <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: '600' }}>{cls.available} Seats</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SearchResults;
