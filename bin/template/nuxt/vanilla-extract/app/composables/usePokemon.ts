export function usePokemon(mode: "client" | "cached" | "fresh") {
    return useFetch(
        mode === "cached" ? "/api/pokemon-cached" : "/api/pokemon",
        {
            key: "pokemon:" + mode,
            server: mode !== "client",
            retry: 0,
            default: () => []
        }
    );
}
