import { useEffect, useState } from 'react';
import { Link } from 'react-router';

function Home() {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchPoke, setSearchPoke] = useState("");

    const handleButtonClick = () => {
        setLoading(true);
        async function searchPokemon() {
            try {
                const response = await fetch(`http://localhost:8000/cards/search/${searchPoke}`);
                const data = await response.json();
                setPokemon(data);
                setLoading(false);
            }
            catch (error) {
                setError(error);
                console.error("Error fetching data:", error);
            }
        }
        searchPokemon()
    }

    useEffect(() => {
        async function fetchPokemon() {
            try {
                const response = await fetch("http://localhost:8000/cards/random");
                const data = await response.json();
                setPokemon(data);
                setLoading(false);
            }
            catch (error) {
                setError(error);
                console.error("Error fetching data:", error);
            }
        }
        fetchPokemon()
    }, []);

    if (error) {
        return <div className='loading'>Something went wrong, try again..</div>;
    }

    if (loading) {
        return <div className='loading'>Loading...</div>;
    }



    return (
        <>
            <div >
                <h1 className='page-head'>Start Your Journey</h1>
            </div>
            <input
                className='input-field'
                type="text"
                placeholder="Search Pokémon..."
                value={searchPoke}
                onChange={(e) => setSearchPoke(e.target.value)}
            />
            <button onClick={handleButtonClick}>Search</button>
            <div className='card-grid'>
                {pokemon.map((p) => (
                    <div key={p.card_id} id={p.card_id}>
                        <h2 className='pokemon-name'>{p.pokemon_name}</h2>
                        <Link to={`/cards/${p.card_id}`}>
                            <img src={p.small_image} alt={p.card_id} />
                        </Link>
                    </div>
                ))}
            </div >

        </>

    )
}

export default Home;
