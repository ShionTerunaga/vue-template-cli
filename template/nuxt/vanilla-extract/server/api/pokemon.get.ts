import { loadPokemon } from "../services/pokemon";

export default defineEventHandler((event) => {
    setResponseHeader(event, "Cache-Control", "no-store");
    return loadPokemon(useRuntimeConfig(event).pokemonApiUrl);
});
