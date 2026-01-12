import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
    const navigate = useNavigate();

    return (
        <nav style={{ background: 'white', borderBottom: '1px solid #e2e8f0', padding: '1rem 0' }}>
            <div className="container flex items-center justify-between">
                <Link to="/" style={{ textDecoration: 'none', color: '#1e293b', fontSize: '1.5rem', fontWeight: '700' }}>
                    RailEase
                </Link>

                <div className="flex items-center gap-4">
                    <Link to="/" style={{ textDecoration: 'none', color: '#64748b', fontWeight: '500' }}>Search Trains</Link>
                    {user ? (
                        <>
                            <Link to="/my-bookings" style={{ textDecoration: 'none', color: '#64748b', fontWeight: '500' }}>My Bookings</Link>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderLeft: '1px solid #e2e8f0', paddingLeft: '1rem' }}>
                                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user.name}</span>
                                <button
                                    onClick={() => { onLogout(); navigate('/'); }}
                                    className="btn btn-secondary"
                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}
                                >
                                    Logout
                                </button>
                            </div>
                        </>
                    ) : (
                        <Link
                            to="/login"
                            className="btn btn-primary"
                            style={{ textDecoration: 'none', padding: '0.5rem 1.25rem' }}
                        >
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
