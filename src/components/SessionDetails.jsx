import React from 'react';
import Navbar from './Navbar';
import './SessionDetails.css';

// Dummy data for sessions
const dummySessions = [
    { id: 's1', device: 'MacBook Pro (M2)', browser: 'Chrome 120.0', location: 'San Francisco, CA', ip: '192.168.1.1', time: 'Just now', current: true },
    { id: 's2', device: 'iPhone 14 Pro', browser: 'Safari 17.0', location: 'San Francisco, CA', ip: '192.168.1.2', time: '2 hours ago', current: false },
    { id: 's3', device: 'Windows PC', browser: 'Edge 119.0', location: 'New York, NY', ip: '192.168.1.3', time: 'Yesterday', current: false },
];

function SessionDetails({ account, onBack }) {
    return (
        <div className="dashboard-layout">
            <Navbar />
            <div className="dashboard-content">
                <div className="page-header">
                    <button className="back-btn" onClick={onBack}>← Back to Accounts</button>
                    <div className="product-info">
                        <div>
                            <h2>{account.name} Sessions</h2>
                            <p>Active and recent login activity for this account.</p>
                        </div>
                    </div>
                </div>

                <div className="sessions-container glass">
                    <div className="sessions-header">
                        <h3>Login History</h3>
                        <button className="logout-all-btn">Log out of all devices</button>
                    </div>

                    <div className="sessions-list">
                        {dummySessions.map((session, index) => (
                            <div key={session.id} className="session-item">
                                <div className="session-icon">
                                    {session.device.includes('iPhone') ? '📱' : '💻'}
                                </div>
                                <div className="session-details">
                                    <div className="session-primary">
                                        <span className="device-name">{session.device}</span>
                                        <span className="browser-name">• {session.browser}</span>
                                        {session.current && <span className="current-badge">Current Session</span>}
                                    </div>
                                    <div className="session-secondary">
                                        <span>{session.location}</span>
                                        <span>• {session.ip}</span>
                                        <span>• {session.time}</span>
                                    </div>
                                </div>
                                {!session.current && (
                                    <button className="revoke-btn">Revoke</button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SessionDetails;
