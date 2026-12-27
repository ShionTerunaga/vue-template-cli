import * as v from "valibot";
import {
    createNone,
    createSome,
    isNone,
    type Option
} from "ts-utility-kit/option";
import {
    checkPromiseReturn,
    createErr,
    createOk,
    isErr,
    type Result
} from "ts-utility-kit/result";
import { fetcherErrors } from "@/shared/error/catalog";
import { resolveHttpError, type FetcherError } from "@/shared/error/fetcher";

export async function fetcher<T extends v.GenericSchema>({
    url,
    signal,
    scheme,
    cache
}: {
    url: Option<string>;
    scheme: T;
    cache?: RequestCache;
    signal?: AbortSignal;
}): Promise<Result<Option<v.InferOutput<T>>, FetcherError>> {
    if (isNone(url)) {
        return createErr(fetcherErrors.missingUrl);
    }

    const res = await checkPromiseReturn({
        fn: () => fetch(url.value, { cache, signal }),
        err: (e) => {
            if (!signal?.aborted) console.error(e);

            return createErr(fetcherErrors.fetchFailed);
        }
    });

    if (isErr(res)) {
        return res;
    }

    if (!res.value.ok) {
        return createErr(resolveHttpError(res.value.status));
    }

    const body = await checkPromiseReturn({
        fn: async () => ({ data: (await res.value.json()) as unknown }),
        err: () => createErr(fetcherErrors.parseFailed)
    });

    if (isErr(body)) {
        return body;
    }

    const judgeType = v.safeParse(scheme, body.value.data);

    if (!judgeType.success) {
        return createErr(fetcherErrors.invalidSchema);
    }

    const okValue = judgeType.output;

    if (okValue === undefined || okValue === null) {
        return createOk(createNone());
    }

    return createOk(createSome(okValue));
}
