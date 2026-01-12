import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
    const [stations, setStations] = useState([]);
    const [search, setSearch] = useState({
        source: '',
        destination: '',
        date: new Date().toISOString().split('T')[0]
    });
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStations = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/trains/stations`);
                setStations(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchStations();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!search.source || !search.destination) return alert('Please select stations');
        navigate(`/search?source=${search.source}&destination=${search.destination}&date=${search.date}`);
    };

    return (
        <div className="container section-padding animate-fade">
            <div className="text-center mb-8">
                <h1>Book Your Train Ticket</h1>
                <p>Simple, fast and reliable booking for your next journey.</p>
            </div>

            <div className="card" style={{ maxWidth: '800px', margin: '0 auto' }}>
                <form onSubmit={handleSearch}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        <div className="form-group">
                            <label>Source Station</label>
                            <select
                                value={search.source}
                                onChange={(e) => setSearch({ ...search, source: e.target.value })}
                            >
                                <option value="">Select Station</option>
                                {stations.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Destination Station</label>
                            <select
                                value={search.destination}
                                onChange={(e) => setSearch({ ...search, destination: e.target.value })}
                            >
                                <option value="">Select Station</option>
                                {stations.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Travel Date</label>
                        <input
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            value={search.date}
                            onChange={(e) => setSearch({ ...search, date: e.target.value })}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-full" style={{ padding: '1rem' }}>
                        Search Available Trains
                    </button>
                </form>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', marginTop: '4rem' }}>
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ color: '#2563eb' }}>Safe</h3>
                    <p>Verified booking process</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ color: '#2563eb' }}>Fast</h3>
                    <p>Instant ticket confirmation</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ color: '#2563eb' }}>Simple</h3>
                    <p>No hidden charges</p>
                </div>
            </div>
        </div>
    );
};

export default Home;
