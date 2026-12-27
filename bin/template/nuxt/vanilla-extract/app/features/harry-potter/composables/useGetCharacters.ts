import { isErr } from "ts-utility-kit/result";
import { isSome } from "ts-utility-kit/option";
import { getCharacter } from "../service/get-character";

export function useGetCharacters() {
    return useAsyncData("characters", async () => {
        const result = await getCharacter();
        if (isErr(result)) {
            throw createError({ statusCode: 502, message: result.err.message });
        }
        return isSome(result.value) ? result.value.value : [];
    });
}
