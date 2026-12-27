# Nuxt Minimal Starter

Look at the
[Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to
learn more.

## Data fetching

- `/pokemon` loads data in the browser through `useFetch` with `server: false`.
- `/pokemon-no-store` fetches fresh data during SSR.
- `/pokemon-force-cache` shares validated data for 600 seconds in Nitro.
- `/harry-potter` wraps a custom service in `useAsyncData`.

Override the upstream URL with `NUXT_POKEMON_API_URL` on the server. The
character endpoint uses `NUXT_PUBLIC_CHARACTERS_API_URL` and must be public. Set
these variables in the deployment environment when starting the built app. Run
`npm run build` followed by `npm run test:ssr` to test with local fixtures.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the
[deployment documentation](https://nuxt.com/docs/getting-started/deployment) for
more information.

## Type checking, linting and formatting with Vize

```bash
pnpm typecheck
pnpm lint
pnpm lint:check
pnpm format
pnpm format:check
```
