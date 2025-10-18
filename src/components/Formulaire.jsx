import { useState } from 'react';

function Formulaire() {
    const [nom, setNom] = useState('');

    const handleClick = () => {
        if (nom.trim() !== '') {
            alert(`Bonjour, ${nom} !`);
        }
    };

    return (
        <div>
            <input 
                type="text" 
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Saisir un nom"
            />
            <button onClick={handleClick}>
                Afficher le message
            </button>
        </div>
    );
}

export default Formulaire;