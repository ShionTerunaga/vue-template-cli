import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:http";
import { createInterface } from "node:readline";
import test from "node:test";

test("SSR, client loading and Nitro cache", { timeout: 30000 }, async (t) => {
    let calls = 0;
    const api = createServer((_req, res) => {
        if (_req.url === "/characters") {
            res.setHeader("Content-Type", "application/json");
            return res.end("[]");
        }
        calls++;
        res.setHeader("Content-Type", "application/json");
        if (calls === 1) return res.end("{}");
        res.end(
            JSON.stringify({
                results: [
                    {
                        name: "fixture-" + calls,
                        url: "https://example.org/pokemon/1/"
                    }
                ]
            })
        );
    });
    api.listen(0, "127.0.0.1");
    await once(api, "listening");
    t.after(() => api.close());

    const app = spawn(process.execPath, [".output/server/index.mjs"], {
        env: {
            ...process.env,
            NITRO_HOST: "127.0.0.1",
            NITRO_PORT: "0",
            NUXT_PUBLIC_CHARACTERS_API_URL:
                "http://127.0.0.1:" + api.address().port + "/characters",
            NUXT_POKEMON_API_URL: "http://127.0.0.1:" + api.address().port
        },
        stdio: ["ignore", "pipe", "inherit"]
    });
    t.after(() => app.kill());
    let origin;
    for await (const line of createInterface({ input: app.stdout })) {
        origin = line.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
        if (origin) break;
    }
    assert.ok(origin, "Nitro did not start");
    const page = async (path) => {
        const res = await fetch(origin + path);
        assert.equal(res.status, 200);
        if (path === "/pokemon-no-store")
            assert.match(res.headers.get("cache-control"), /no-store/);
        const html = await res.text();
        return html.split("</main>")[0];
    };
    assert.match(await page("/harry-potter"), /データがありません/);
    assert.match(await page("/pokemon"), /読み込み中/);
    assert.equal(calls, 0);
    const failed = await fetch(origin + "/api/pokemon-cached");
    assert.equal(failed.status, 502);
    assert.match(await page("/pokemon-force-cache"), /fixture-2/);
    assert.match(await page("/pokemon-force-cache"), /fixture-2/);
    assert.equal(calls, 2);
    assert.match(await page("/pokemon-no-store"), /fixture-3/);
    assert.match(await page("/pokemon-no-store"), /fixture-4/);
});
