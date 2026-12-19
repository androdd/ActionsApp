# ActionsApp

React frontend and Node.js (Express) backend, both in TypeScript.

```sh
pnpm install
pnpm dev
```

Open http://localhost:5173. The page shows the response of `GET /api/hello`,
served by the backend on port 3001 and proxied by Vite in development.

`pnpm lint` checks the code with Oxlint, and `pnpm build` type-checks and
builds both packages.
