# Phase 1 Deployment

## Railway

Create two Railway services from the same GitHub repository and branch.

### Web
- Build context: repository root.
- Dockerfile: `web/Dockerfile`.
- Port: `3000`.
- Runtime variable: `API_INTERNAL_URL` set to the backend private URL.

### Backend
- Build context: repository root.
- Dockerfile: `backend/api/Dockerfile`.
- Port: `8080`.
- Variables: `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`.

### PostgreSQL
Use Railway PostgreSQL initially. Pass its private connection URL and credentials to the backend service only.

## DNS and routing

- `www.example.com` (or the apex domain) routes to the Next.js service.
- Browser requests to `/api/**` are handled by Next.js and forwarded privately to the Spring Boot service.
- The backend does not need a public domain for the initial website flow. A separate API hostname can be added later for integrations/mobile.
- TLS is terminated by Railway's ingress.

## Security

- Keep database credentials and provider secrets in Railway environment variables.
- `API_INTERNAL_URL` is server-only and must not use the `NEXT_PUBLIC_` prefix.
- Do not enable wildcard CORS just to support the Next.js proxy; the browser talks to the Next.js origin.
