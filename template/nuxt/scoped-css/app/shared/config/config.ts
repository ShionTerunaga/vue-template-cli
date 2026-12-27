import { optionConversion } from "ts-utility-kit/option";

export const appConfig = {
    get charactersApiUrl() {
        return optionConversion(useRuntimeConfig().public.charactersApiUrl);
    }
};
