import { mount, flushPromises } from "@vue/test-utils";
import { expect, it, vi } from "vitest";
import { createOk, createErr } from "ts-utility-kit/result";
import { createNone, createSome } from "ts-utility-kit/option";
import { useRequest } from "@/composables/useRequest";
import { fetcherErrors } from "@/shared/error/catalog";

it("retries failed requests and cancels pending work on unmount", async () => {
    const load = vi
        .fn()
        .mockResolvedValueOnce(createErr(fetcherErrors.fetchFailed))
        .mockResolvedValueOnce(createOk(createSome("ok")))
        .mockImplementation(() => new Promise(() => {}));
    let request!: ReturnType<typeof useRequest<string>>;
    const wrapper = mount({
        setup() {
            request = useRequest<string>(load);
        },
        render: () => null
    });
    await flushPromises();
    expect(request.error.value).toEqual(createSome(fetcherErrors.fetchFailed));
    expect(request.isLoading.value).toBe(false);
    await request.refresh();
    expect(request.data.value).toEqual(createSome("ok"));
    expect(request.error.value).toEqual(createNone());
    expect(request.isLoading.value).toBe(false);
    void request.refresh();
    wrapper.unmount();
    expect(load.mock.calls[2][0].aborted).toBe(true);
});
