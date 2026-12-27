import { useRequest } from "@/composables/useRequest";
import { getPokemon } from "../service/get-pokemon";

export function useGetPokemon() {
    const { data, isLoading, error, refresh } = useRequest(getPokemon);
    return { pokemon: data, isLoading, error, refresh };
}
