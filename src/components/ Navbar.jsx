import React from 'react';
import { Link } from 'react-router-dom'; // si tu utilises react-router-dom

export default function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <h1 className="text-xl font-bold">Fact-Check Hub</h1>
            <div className="space-x-4">
                <Link to="/" className="hover:underline">Accueil</Link>
                <Link to="/login" className="hover:underline">Login</Link>
                <Link to="/register" className="hover:underline">Register</Link>
                <Link to="/dashboard" className="hover:underline">Dashboard</Link>
            </div>
        </nav>
    );
}
