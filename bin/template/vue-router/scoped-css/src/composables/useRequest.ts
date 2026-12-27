import { onMounted, onUnmounted, ref, shallowRef } from "vue";
import { createNone, createSome, type Option } from "ts-utility-kit/option";
import { isErr, type Result } from "ts-utility-kit/result";
import type { FetcherError } from "@/shared/error/fetcher";

/** The service must return failures as Err instead of rejecting. */
export function useRequest<T>(
    load: (signal: AbortSignal) => Promise<Result<Option<T>, FetcherError>>
) {
    const data = shallowRef<Option<T>>(createNone());
    const error = shallowRef<Option<FetcherError>>(createNone());
    const isLoading = ref(true);
    let controller: AbortController | undefined;

    async function refresh() {
        controller?.abort();
        controller = new AbortController();
        const { signal } = controller;
        isLoading.value = true;
        error.value = createNone();

        const result = await load(signal);
        if (signal.aborted) return;

        if (isErr(result)) {
            error.value = createSome(result.err);
        } else {
            data.value = result.value;
        }
        isLoading.value = false;
    }

    onMounted(refresh);
    onUnmounted(() => controller?.abort());
    return { data, error, isLoading, refresh };
}
