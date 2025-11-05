import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import ArticleCard from '../components/ArticleCard';

export default function Dashboard() {
    const articles = [
        { id: 1, title: 'Article A', description: 'Contenu de l’article A', status: 'Vérifié' },
        { id: 2, title: 'Article B', description: 'Contenu de l’article B', status: 'Non vérifié' },
    ];

    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-8">
                <h2 className="text-2xl font-bold mb-6">Tableau de bord</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {articles.map(article => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </div>
    );
}
