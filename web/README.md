# MMMA Web

Next.js customer storefront and admin portal.

## Run

From repository root:

```bash
npm install
npm run dev:web
```

Open `http://localhost:3000`.

The Next.js `/api/[...path]` route proxies REST requests to the Spring Boot service using server-only `API_INTERNAL_URL` (default `http://localhost:8080`).

## Build and run

```bash
npm run build:web
npm run start:web
```

The production website runs in the full Next.js Node.js runtime. Do not enable `output: "export"` for Phase 1; this project intentionally relies on server-side rendering and runtime Route Handlers.

## Frontend boundaries

- Put reusable React UI in `src/components`.
- Organise customer/admin workflows under `src/features`.
- Put shared browser HTTP logic in `src/lib/api-client.ts`.
- Use `src/lib/server-api.ts` for server-side data fetching.
- Keep shared TypeScript contracts in `packages/shared`.
- Keep all authoritative business rules in the Spring Boot API.
