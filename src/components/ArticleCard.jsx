import React from 'react';

export default function ArticleCard({ article }) {
    const { title, description, status } = article;
    const statusColor = status === 'Vérifié' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

    return (
        <div className="border rounded shadow p-4 hover:shadow-lg transition">
            <h3 className="font-bold text-lg mb-2">{title}</h3>
            <p className="mb-2">{description}</p>
            <span className={`px-2 py-1 text-sm rounded ${statusColor}`}>{status}</span>
        </div>
    );
}
