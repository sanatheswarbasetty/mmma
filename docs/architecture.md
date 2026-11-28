# MMMA Phase 1 Architecture

## Deployment units

One Git repository contains two independently deployable applications:

- Next.js web application, Node.js runtime, port 3000.
- Spring Boot REST API, Java runtime, port 8080.
- PostgreSQL database, port 5432.

The customer website and admin portal share the Next.js application. The backend is a modular monolith; Maven modules are not microservices.

## Request flow

```text
Browser
  |
  | GET /
  v
Next.js web server :3000
  |
  +--> Server Components render HTML / fetch public data
  |
  | /api/v1/*
  v
Next.js API catch-all proxy
  |
  v
Spring Boot REST API :8080
  |
  v
Application use cases -> Domain rules
  |
  v
Infrastructure adapters -> PostgreSQL / external providers
```

The browser calls same-origin `/api/**`. The Next.js Route Handler forwards the request to Spring Boot using server-only `API_INTERNAL_URL`. This keeps private backend service addresses and future internal service routing out of client-side JavaScript.

## Backend module dependency direction

```text
api -> application -> domain
api -> infrastructure -> application / domain
```

- `domain`: business rules and domain model; no framework dependencies.
- `application`: use cases and ports.
- `infrastructure`: JPA repositories and third-party adapters.
- `api`: Spring Boot composition root, REST controllers and runtime configuration.

## Future mobile readiness (not part of Phase 1)

The backend API remains the business source of truth. Keep feature mutations in REST APIs rather than exclusively in Next.js Server Actions. Keep browser-facing API access behind the shared `web/src/lib/api-client.ts` module and contracts in `packages/shared`. A later mobile app will still need native navigation, secure storage, push notification and device integration work, but should reuse API contracts and backend use cases.
