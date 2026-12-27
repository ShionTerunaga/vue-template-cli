---
create-vue-template: minor
---

Add Nuxt examples for client-side fetching, per-request SSR, and a 10-minute
Nitro cache. Vue Router templates now cancel pending requests on navigation,
lazy-load routes, and include a 404 page. Both templates support retrying failed
requests.

When reusing an existing environment file, rename `NUXT_PUBLIC_POKEMON_API_URL`
to `NUXT_POKEMON_API_URL` and `NUXT_PUBLIC_API_KEY` to
`NUXT_PUBLIC_CHARACTERS_API_URL`. Vue Router now uses `VITE_CHARACTERS_API_URL`
and still accepts `VITE_API_KEY` as a fallback.
