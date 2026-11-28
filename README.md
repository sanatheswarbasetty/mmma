# Mana Millets Mana Aarogyam (MMMA)

MMMA is a **Phase 1 web monorepo** with two independently deployable applications:

1. `web/` — Next.js customer storefront and admin portal, running on Node.js.
2. `backend/` — Java/Spring Boot modular monolith exposing REST APIs.

Both are maintained in one Git repository. PostgreSQL is a separate database service. Mobile application development is explicitly deferred; no Capacitor or native mobile project is included in this phase.

## Technology baseline

| Area | Technology |
|---|---|
| Web | Next.js 16.4.6, React 19.3.1, TypeScript |
| Web runtime | Node.js 26.13.1 LTS |
| Backend | Java 21, Spring Boot 4.2.0, Maven |
| Backend structure | Domain, Application, Infrastructure, API modules |
| Database | PostgreSQL |
| Database migrations | Liquibase dependency; enabled when the initial changeset is added |
| Local orchestration | Docker Compose |
| CI | GitHub Actions |

## Repository layout

```text
mmma/
├── backend/
│   ├── pom.xml
│   ├── domain/                    # Framework-independent domain rules
│   ├── application/               # Use cases and ports
│   ├── infrastructure/            # JPA, DB and external adapters
│   └── api/                       # Spring Boot REST application
├── web/                           # Next.js customer + admin application
│   ├── src/app/
│   ├── src/components/
│   ├── src/features/
│   ├── src/lib/
│   ├── Dockerfile
│   └── package.json
├── packages/
│   └── shared/                    # Shared TypeScript contracts and types
├── database/
├── docs/
├── docker-compose.yml
├── package.json                   # npm workspaces
└── pom.xml                        # Maven parent
```

## Prerequisites

- JDK 21
- Apache Maven 3.9+
- Node.js 26.13.1 LTS and npm
- Docker Engine / Docker Desktop with Docker Compose

## Local development

Install frontend workspace dependencies once from the repository root:

```bash
npm install
```

This generates `package-lock.json`. Commit that file to Git so team members and CI use the same dependency resolution; then use `npm ci` for clean, repeatable installs.

Start PostgreSQL:

```bash
docker compose up -d postgres
```

Terminal 1 — Spring Boot REST API (`http://localhost:8080`):

```bash
mvn -pl backend/api -am spring-boot:run
```

Terminal 2 — Next.js website (`http://localhost:3000`):

```bash
npm run dev:web
```

Open `http://localhost:3000`. The browser calls same-origin `/api/**` endpoints. A Next.js Route Handler forwards those requests to Spring Boot using the server-only `API_INTERNAL_URL`. This keeps browser requests same-origin and avoids exposing the backend private hostname in client-side JavaScript.

Initial backend endpoints:
- `GET http://localhost:8080/api/v1/system/status`
- `GET http://localhost:8080/actuator/health`

## Production build

Build the web application:

```bash
npm run build:web
```

Run it:

```bash
npm run start:web
```

The web app uses the full Next.js Node.js runtime. Server Components can fetch data from Spring Boot, while browser-side API calls use the Next.js `/api/**` proxy. SSR, metadata, server-side data fetching and supported Next.js runtime features remain available.

Build the backend:

```bash
mvn -pl backend/api -am clean verify
```

Run the executable API JAR:

```bash
java -jar backend/api/target/mmma-api.jar
```

The backend listens on port `8080`.

## Configuration

The web service reads:
- `API_INTERNAL_URL`: private/internal URL of the Spring Boot service, for example `http://localhost:8080` locally or the backend's Railway private URL in deployment. This variable is server-only and must not be prefixed with `NEXT_PUBLIC_`.

The backend reads:
- `PORT` (defaults to `8080`)
- `SPRING_DATASOURCE_URL`
- `SPRING_DATASOURCE_USERNAME`
- `SPRING_DATASOURCE_PASSWORD`

See `.env.example` and `web/.env.example`. Never commit actual secrets.

## Docker Compose

Build and start all Phase 1 services:

```bash
docker compose up --build
```

- Website: `http://localhost:3000`
- REST API: `http://localhost:8080`
- PostgreSQL: `localhost:5432`

Stop:

```bash
docker compose down
```

## Railway deployment

Deploy two services from the same repository.

### Web service
- Build context: repository root
- Dockerfile path: `web/Dockerfile`
- Port: `3000`
- Runtime variable: `API_INTERNAL_URL` pointing to the backend's private Railway URL

### Backend service
- Build context: repository root
- Dockerfile path: `backend/api/Dockerfile`
- Port: `8080`
- Database variables: `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`

### Database
Use Railway PostgreSQL initially. Keep all credentials in Railway service variables, not in Git.

The public website domain routes to Next.js. The backend may be exposed through a separate API domain if needed, but browser calls can continue going through the web service's `/api/**` proxy.

## Backend module rules

Dependency direction:

```text
api -> application -> domain
api -> infrastructure -> application / domain
```

- `domain` must not depend on Spring, JPA, HTTP or external provider SDKs.
- `application` contains use cases and ports/interfaces.
- `infrastructure` implements persistence and external integration adapters.
- `api` is the Spring Boot composition root, REST controllers and application entry point.

These are modules of one backend deployment, not microservices.

## Future mobile readiness (deferred)

No mobile app, Capacitor configuration or native project is included in Phase 1.

To reduce future rework:
- Keep business logic and authorization in Spring Boot REST APIs.
- Keep API calls behind the shared frontend API client.
- Keep common TypeScript contracts in `packages/shared`.
- Avoid putting business mutations exclusively in Next.js Server Actions.
- Keep frontend feature logic separate from page-specific presentation.

When mobile is approved for a later phase, a native shell and platform integrations can be introduced without moving business rules out of Spring Boot. Some mobile-specific navigation, secure storage, push notification and native device integration work will still be needed.



## Intentionally deferred

This is the platform foundation, not the full commerce application. Subscription, customer, product, branch, inventory, recipes, production, orders, payments, OTP, notifications and admin workflows will be implemented as explicit features with tests and Liquibase migrations.
