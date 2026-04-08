import { PokemonsResponse, SimplePokemon, PokemonGrid } from "../../../pokemons";

const getPokemons = async (limit = 20, offset = 0): Promise<SimplePokemon[]> => {

    const data: PokemonsResponse = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`)
        .then(res => res.json());

    const pokemons = data.results.map(pokemon => ({
        id: pokemon.url.split('/').at(-2)!,
        name: pokemon.name,
    }))

    // throw new Error('Error del lado del server')

    return pokemons;

}


export const metadata = {
    title: 'Pokemons',
    description: 'A page with a list of Pokemon',
};
export default async function PokemonsPage() {

    const pokemons = await getPokemons(80)

    return (

        <div className="flex flex-col items-center">
            <h1>Pokemons Page</h1>

            <span className="text-2xl my-2">Listado de Pokémons <small>estático</small></span>

            <PokemonGrid pokemons={pokemons} />
        </div>
    );
}