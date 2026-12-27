import { loadPokemon } from "../services/pokemon";

// Only cache validated, public data. Failed requests can be retried immediately.
const cachedPokemon = defineCachedFunction(loadPokemon, {
    name: "pokemon",
    maxAge: 600,
    swr: false
});

export default defineEventHandler((event) => {
    return cachedPokemon(useRuntimeConfig(event).pokemonApiUrl);
});
