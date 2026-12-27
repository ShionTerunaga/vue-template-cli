import { useRequest } from "@/composables/useRequest";
import { getCharacter } from "../service/get-character";

export function useGetCharacters() {
    const { data, isLoading, error, refresh } = useRequest(getCharacter);
    return { characters: data, isLoading, error, refresh };
}
