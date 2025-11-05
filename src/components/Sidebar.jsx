import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar() {
    return (
        <div className="w-64 bg-gray-100 min-h-screen p-6">
            <h2 className="text-xl font-bold mb-6">Menu</h2>
            <ul className="space-y-4">
                <li>
                    <Link to="/dashboard" className="hover:text-blue-600">Articles</Link>
                </li>
                <li>
                    <Link to="/dashboard" className="hover:text-blue-600">Ajouter un article</Link>
                </li>
                <li>
                    <Link to="/dashboard" className="hover:text-blue-600">Profil</Link>
                </li>
                <li>
                    <Link to="/dashboard" className="hover:text-blue-600">Déconnexion</Link>
                </li>
            </ul>
        </div>
    );
}
