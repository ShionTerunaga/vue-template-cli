import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

export default defineNuxtConfig({
    devtools: { enabled: true },
    modules: ["@nuxt/image"],
    typescript: {
        appTsConfig: { include: ["../stories/**/*"] }
    },
    vite: {
        plugins: [vanillaExtractPlugin()],
        ssr: { noExternal: ["unctx"] }
    },
    runtimeConfig: {
        pokemonApiUrl: "https://pokeapi.co/api/v2/pokemon?limit=20",
        public: {
            charactersApiUrl: "https://hp-api.onrender.com/api/characters"
        }
    },
    routeRules: {
        "/pokemon-no-store": { headers: { "cache-control": "no-store" } }
    }
});
