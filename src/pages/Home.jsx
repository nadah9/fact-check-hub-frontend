import React from 'react';
import Navbar from '../components/Navbar';
import ArticleCard from '../components/ArticleCard';

export default function Home() {
    // Exemple d'articles
    const articles = [
        { id: 1, title: 'Article 1', description: 'Description de l’article 1', status: 'Vérifié' },
        { id: 2, title: 'Article 2', description: 'Description de l’article 2', status: 'Non vérifié' },
        { id: 3, title: 'Article 3', description: 'Description de l’article 3', status: 'Vérifié' },
    ];

    return (
        <div>
            <Navbar />
            <div className="p-8">
                <h2 className="text-2xl font-bold mb-6">Bienvenue sur Fact-Check Hub</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {articles.map(article => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>
            </div>
        </div>
    );
}
