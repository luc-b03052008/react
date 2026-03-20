import styles from './Pokemon.module.css';
import { useEffect, useState } from 'react';

export function Pokemonapi() {
    const [pokemon, setPokemon] = useState(null);

    useEffect(() => {
        fetch("https://pokeapi.co/api/v2/pokemon/85")
            .then(response => response.json())
            .then(data => {
                setPokemon(data);
                console.log(data); 
            });
    }, []);

    if (!pokemon) {
        return (
            <section className={styles.pokemon}>
                <h2>Fetching Pokémon...</h2>
            </section>
        );
    }

    return (
        <section className={styles.pokemon}>
            <h2 className={styles.name}>{pokemon.name}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name} />
        </section>
    );
}

