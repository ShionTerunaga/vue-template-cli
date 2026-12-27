import { checkPromiseReturn, createErr, isErr } from "ts-utility-kit/result";
import type { PokemonView } from "../../shared/types/pokemon";
import * as v from "valibot";

const pokemonApiScheme = v.object({
    results: v.array(
        v.object({
            name: v.string(),
            url: v.string()
        })
    )
});

export function parsePokemon(input: unknown): PokemonView[] {
    const result = v.safeParse(pokemonApiScheme, input);
    if (!result.success) {
        throw createError({
            statusCode: 502,
            statusMessage: "Invalid Pokemon response"
        });
    }
    return result.output.results.flatMap((item) => {
        const id = item.url.match(/\/pokemon\/(\d+)\/?$/)?.[1];

        if (id === undefined) {
            return [];
        }

        return [
            {
                id: Number(id),
                name: item.name,
                image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
            }
        ];
    });
}

export async function loadPokemon(url: string) {
    const response = await checkPromiseReturn({
        fn: async () => ({
            data: await $fetch<unknown>(url, { timeout: 8000, retry: 0 })
        }),
        err: () =>
            createErr(
                createError({
                    statusCode: 502,
                    statusMessage: "Pokemon API unavailable"
                })
            )
    });

    if (isErr(response)) throw response.err;
    return parsePokemon(response.value.data);
}
