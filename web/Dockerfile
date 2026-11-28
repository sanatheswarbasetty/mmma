# Build context must be the repository root.
FROM node:26.13.1-alpine AS build
WORKDIR /workspace

COPY package.json ./
COPY web/package.json ./web/package.json
COPY packages/shared/package.json ./packages/shared/package.json
RUN npm install --no-audit --no-fund

COPY . .
ENV NODE_ENV=production
RUN npm run build:web

FROM node:26.13.1-alpine AS runtime
WORKDIR /workspace
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

COPY --from=build /workspace/package.json ./package.json
COPY --from=build /workspace/web ./web
COPY --from=build /workspace/packages ./packages
COPY --from=build /workspace/node_modules ./node_modules

EXPOSE 3000
CMD ["npm", "run", "start:web"]
