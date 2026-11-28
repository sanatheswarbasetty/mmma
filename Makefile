.PHONY: install db-up db-down backend-dev web-dev web-build web-lint web-typecheck verify compose-up compose-down

install:
	npm install

db-up:
	docker compose up -d postgres

db-down:
	docker compose down

backend-dev:
	mvn -pl backend/api -am spring-boot:run

web-dev:
	npm run dev:web

web-build:
	npm run build:web

web-lint:
	npm run lint:web

web-typecheck:
	npm run typecheck:web

verify:
	mvn -B -ntp -pl backend/api -am verify
	npm run lint:web
	npm run typecheck:web
	npm run build:web

compose-up:
	docker compose up --build

compose-down:
	docker compose down
