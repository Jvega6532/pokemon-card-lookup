import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';


function PokemonCard() {
    const { cardId } = useParams();
    const [cardDetails, setCardDetails] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showFavorite, setShowFavorite] = useState(false);

    const handleAddFavorite = () => {
        setLoading(true);
        async function addFavoritePokemon() {
            try {
                const body = JSON.stringify({
                    card_id: cardId
                })
                const response = await fetch(`http://localhost:8000/favorites`, {
                    method: 'post',
                    headers: { 'Content-Type': 'application/json' },
                    body: body
                });
                const data = await response.json();
                setShowFavorite(false);
                setLoading(false);
            }
            catch (error) {
                setError(error);
                console.error("Error fetching data:", error);
            }
        }
        addFavoritePokemon()
    }

    const handleDeleteFavorite = () => {
        setLoading(true);
        async function deleteFavoritePokemon() {
            try {
                const response = await fetch(`http://localhost:8000/favorites/${cardId}`, {
                    method: "delete",
                });
                const data = await response.json();
                setShowFavorite(true);
                setLoading(false);
            }
            catch (error) {
                setError(error);
                console.error("Error fetching data:", error);
            }
        }
        deleteFavoritePokemon()
    }



    useEffect(() => {
        async function fetchCardDetails() {
            try {
                const response = await fetch(`http://localhost:8000/cards/${cardId}`);
                const data = await response.json();
                setCardDetails(data);
            } catch (error) {
                setError(error);
                console.error("Error fetching card details:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchCardDetails();
        async function fetchFavoriteDetails() {
            try {
                const response = await fetch(`http://localhost:8000/cards/${cardId}/favorites`)
                const data = await response.json()
                if (data.length === 0) {
                    setShowFavorite(true)
                } else {
                    setShowFavorite(false)
                }
            } catch (error) {
                setError(error);
                console.error("Error fetching card details:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchFavoriteDetails();
    }, [cardId]);

    if (loading)
        return <div className='loading'>Loading card details...</div>;
    if (error)
        return <div className='loading'>Failed to load card details.</div>;

    return (
        <>
            <div>
                <img src={cardDetails.large_image} alt={cardDetails.pokemon_name} />
                <p className='loading'>{cardDetails.production_total}</p>
                {showFavorite ? <button onClick={handleAddFavorite}>
                    Add Favorite
                </button> : <button onClick={handleDeleteFavorite}>
                    Remove Favorite
                </button>}
            </div>
        </>
    );
}

export default PokemonCard;
