import React from 'react';
import './Navbar.css';

function Navbar() {
    return (
        <nav className="glass app-navbar">
            <div className="navbar-brand">
                <h1>b2auth</h1>
            </div>
            <ul className="navbar-links">
                <li className="active"><a href="#auth">Authentication</a></li>
                <li><a href="#accounts">Account Manager</a></li>
                <li><a href="#sessions">Sessions</a></li>
            </ul>
            <div className="navbar-user">
                <div className="user-avatar">
                    <span>A</span>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
