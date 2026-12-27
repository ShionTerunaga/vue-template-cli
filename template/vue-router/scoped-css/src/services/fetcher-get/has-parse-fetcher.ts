import * as v from "valibot";
import { createNone, isNone, type Option } from "ts-utility-kit/option";
import { createOk, isErr, type Result } from "ts-utility-kit/result";
import { fetcher } from "./fetcher";
import { type FetcherError } from "@/shared/error/fetcher";

export async function hasParseFetcher<T extends v.GenericSchema, S>({
    url,
    signal,
    scheme,
    cache,
    parse
}: {
    url: Option<string>;
    scheme: T;
    cache?: RequestCache;
    signal?: AbortSignal;
    parse: (scheme: v.InferOutput<T>) => Result<Option<S>, FetcherError>;
}): Promise<Result<Option<S>, FetcherError>> {
    const fetcherResult = await fetcher<T>({
        url,
        signal,
        scheme,
        cache
    });

    if (isErr(fetcherResult)) {
        return fetcherResult;
    }

    if (isNone(fetcherResult.value)) {
        return createOk(createNone());
    }

    return parse(fetcherResult.value.value);
}
