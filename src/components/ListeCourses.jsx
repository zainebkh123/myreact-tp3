import { useState } from 'react';

function ListeCourses() {
    const [articles, setArticles] = useState([]);
    const [article, setArticle] = useState('');

    const ajouterArticle = () => {
        if (article.trim() !== '') {
            setArticles([...articles, article]);
            setArticle('');
        }
    };

    return (
        <div>
            <input 
                type="text"
                value={article}
                onChange={(e) => setArticle(e.target.value)}
                placeholder="Ajouter un article"
            />
            <button onClick={ajouterArticle}>
                Ajouter
            </button>
            
            <ul>
                {articles.map((art, index) => (
                    <li key={index}>{art}</li>
                ))}
            </ul>
        </div>
    );
}

export default ListeCourses;