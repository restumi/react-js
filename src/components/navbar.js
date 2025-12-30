import { Link } from "react-router-dom";
import React from "react";
import '../App.css';

function Navbar() {
    return (
        <nav style={{ padding: '20px 30px', backgroundColor: '#1E293B', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderRadius: '10px' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold' }}>React App</div>
            <div style={{ display: 'flex', gap: '10px' }}>
                <Link to="/" style={{ color: 'white', textDecoration: 'none' }} className="navLink">Hobbies</Link>
                <Link to="/students" style={{ color: 'white', textDecoration: 'none' }} className="navLink">Students</Link>
            </div>
        </nav>
    )
}
export default Navbar;