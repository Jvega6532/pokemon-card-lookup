import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

function Home() {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchPoke, setSearchPoke] = useState("");
    const navigate = useNavigate()

    const handleButtonClick = () => {
        console.log(searchPoke)
        setLoading(true);
        async function searchPokemon() {
            try {
                const response = await fetch(`http://localhost:8000/cards/${searchPoke}`);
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
        return <div>Something went wrong, try again..</div>;
    }

    if (loading) {
        return <div>Loading...</div>;
    }



    return (
        <>
            <h1>Home</h1>
            <input
                type="text"
                placeholder="Search Pokémon..."
                value={searchPoke}
                onChange={(e) => setSearchPoke(e.target.value)}
            />
            <button onClick={handleButtonClick}>Search</button>
            <div>
                {pokemon.map((p) => (
                    <div key={p.card_id} id={p.card_id}>
                        <h2 className='read-the-docs'>{p.pokemon_name}</h2>
                        <img src={p.small_image} alt={p.card_id} onClick={() => navigate(`/cards/${p.card_id}`)} />
                    </div>
                ))}
            </div >

        </>

    )
}

export default Home;
