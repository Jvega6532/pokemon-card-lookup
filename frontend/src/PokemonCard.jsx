import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function PokemonCard() {
    const { cardId } = useParams();
    const [cardDetails, setCardDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCardDetails() {
            try {
                const response = await fetch(`http://localhost:8000/cards/${cardId}`);
                const data = await response.json();
                setCardDetails(data);
                console.log(data)
            } catch (error) {
                setError(error);
                console.error("Error fetching card details:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchCardDetails();
    }, [cardId]);

    if (loading)
        return <div>Loading card details...</div>;
    if (error)
        return <div>Failed to load card details.</div>;

    return (
        <>
            <div>
                <h1>{cardDetails.pokemon_name}</h1>
                <img src={cardDetails.large_image} alt={cardDetails.pokemon_name} />
                <p>{cardDetails.production_total}</p>
            </div>
        </>
    );
}

export default PokemonCard;
